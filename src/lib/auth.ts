import { useSyncExternalStore } from "react";

/*
 * Who is on the title screen. Anyone can play: pick a name once and go ashore.
 *
 *   naming  no name yet: the name picker comes up
 *   ready   named: the game is theirs
 *
 * The name lives in this browser. The grand map already knows each player by
 * a token this browser keeps (see the client's net code), so the name is just
 * what's shown over their head.
 */
export type AuthStatus = "naming" | "ready";

export interface AuthState {
  status: AuthStatus;
  username: string | null;
  /* A one-off line for the title screen, such as a welcome. */
  notice: Notice | null;
}

interface Notice {
  id: number;
  text: string;
  tone: "info" | "error";
  /* Stays up until replaced, rather than fading after a few seconds. */
  sticky?: boolean;
}

const NAME_KEY = "farshore-name";
/* Where the invite-era sign-in kept the name, so returning players keep theirs. */
const OLD_CACHE_KEY = "farshore-player";

function readName(): string | null {
  try {
    const name = localStorage.getItem(NAME_KEY);
    if (name && isValidUsername(name)) return name;
    const old = localStorage.getItem(OLD_CACHE_KEY);
    const username = old ? (JSON.parse(old) as { username?: unknown }).username : null;
    if (typeof username === "string" && isValidUsername(username)) {
      localStorage.setItem(NAME_KEY, username);
      return username;
    }
  } catch {
    /* Private mode and friends: they'll just pick a name again. */
  }
  return null;
}

const initialName = typeof window === "undefined" ? null : readName();

let state: AuthState = {
  status: initialName ? "ready" : "naming",
  username: initialName,
  notice: null,
};
const listeners = new Set<() => void>();

function set(next: Partial<AuthState>) {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}

let noticeId = 0;
function notify(text: string) {
  set({ notice: { id: ++noticeId, text, tone: "info" } });
}

export function dismissNotice() {
  if (state.notice) set({ notice: null });
}

export function subscribeAuth(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAuth() {
  return state;
}

export function useAuth() {
  return useSyncExternalStore(subscribeAuth, getAuth);
}

/* ---- Usernames ----------------------------------------------------------- */

export const USERNAME = { min: 3, max: 16 };

const RESERVED = new Set([
  "admin",
  "administrator",
  "farshore",
  "mod",
  "moderator",
  "staff",
  "support",
  "system",
  "root",
  "null",
  "undefined",
  "guest",
  "player",
  "you",
  "me",
]);

/* What can be typed at all: anything else is dropped as it's typed. */
export function cleanUsername(value: string) {
  return value
    .replace(/\s+/g, "_")
    .replace(/[^A-Za-z0-9_]/g, "")
    .slice(0, USERNAME.max);
}

/* 3–16 letters, numbers or underscores, and not a reserved word. */
export function isValidUsername(name: string) {
  return /^[A-Za-z0-9_]{3,16}$/.test(name) && !RESERVED.has(name.toLowerCase());
}

export function claimUsername(raw: string) {
  const username = raw.trim();
  if (!isValidUsername(username))
    throw new Error("3–16 letters, numbers or underscores, and not a reserved word.");
  try {
    localStorage.setItem(NAME_KEY, username);
  } catch {
    /* Kept for this visit only. */
  }
  const first = state.status === "naming";
  set({ status: "ready", username });
  notify(first ? `Welcome ashore, ${username}` : `You're now ${username}`);
  return username;
}
