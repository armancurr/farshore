import { PencilSimpleIcon } from "@phosphor-icons/react";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { PopoverTitle } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { CREATIVE } from "../../game/client/modes";

/*
 * The small pointer from a menu card up to its button. The card sits a little
 * past the button's right edge, so the pointer lands under the button's icon.
 */
export function MenuPointer() {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-[6px] right-[14px] size-[10px] rotate-45 rounded-tl-[2px] border-t border-l border-[#242424] bg-[#121212]"
    />
  );
}

const title = "m-0 text-lg leading-tight font-bold text-white";
const sub = "mt-1.5 text-[13px] leading-normal text-white/80";

/* Each inner list is one group; the card draws a thin line between groups. */
const CONTROL_GROUPS: [string, string[]][][] = [
  [
    ["Walk around", ["W", "A", "S", "D"]],
    ["Jump", ["Space"]],
    ["Run", ["Shift"]],
  ],
  [
    ["Use what you hold", ["Click", "F"]],
    ["Grab, talk, open", ["E"]],
    ["Pick a tool", ["1–9", "Wheel"]],
    ["Open your pack", ["Tab", "I"]],
  ],
  [
    ["Arsenal: hold, point, let go", ["Q"]],
    ["Marketplace: weapons, vehicles, skins, land, crew", ["K"]],
    ["The map", ["N"]],
    ["First or third person", ["V"]],
  ],
  [
    ["Building: turn it", ["R", "Wheel"]],
    ["Move what you built, or sell it", ["E", "X"]],
    ["Mend what's been battered or burnt", ["R"]],
  ],
  [
    ["Call your crew, or send them home", ["G"]],
    ["Your crew hold where you stand", ["H"]],
  ],
  /* Creative is only there while developing. */
  ...(CREATIVE
    ? [
        [
          ["Creative mode", ["Shift+C"]],
          ["Take off, or drop", ["Space ×2"]],
          ["Fly flat out", ["W ×2"]],
        ] as [string, string[]][],
      ]
    : []),
];

const CONTROL_FOOT: [string, string][] = [
  ["C", "This card"],
  ["N", "Map"],
  ["M", "Mute"],
  ["Esc", "Pause"],
];

/* What goes inside the Controls tooltip. */
export function ControlsCard() {
  return (
    <>
      <h2 className={title}>Controls</h2>
      <p className={sub}>Getting by on the island</p>
      {CONTROL_GROUPS.map((rows, g) => (
        <Fragment key={rows[0][0]}>
          {g === 0 ? <div className="mt-3" /> : <Separator className="mt-2 mb-2" />}
          {rows.map(([action, keys]) => (
            <div
              key={action}
              className="flex items-center justify-between gap-3 py-[5px] text-[13px] text-white/90"
            >
              {action}
              <span className="flex gap-1">
                {keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            </div>
          ))}
        </Fragment>
      ))}
      <Separator className="mt-3.5" />
      <div className="flex justify-between pt-3 text-xs text-white/80">
        {CONTROL_FOOT.map(([key, action]) => (
          <span key={key} className="flex items-center gap-1.5">
            <Kbd>{key}</Kbd>
            {action}
          </span>
        ))}
      </div>
    </>
  );
}

/* The player's own card, under their name in the title bar. */
export function PlayerCard(props: { username: string; onRename: () => void }) {
  return (
    <div className="px-[18px] pt-[18px] pb-4">
      <PopoverTitle className="break-all">{props.username}</PopoverTitle>
      <p className={sub}>Your island waits on the grand map</p>
      <Separator className="mt-3.5" />
      <div className="flex items-center justify-between gap-3 pt-3 text-xs text-white/80">
        Kept in this browser
        <Button variant="link" size="bare" className="gap-1" onClick={props.onRename}>
          <PencilSimpleIcon size={13} weight="bold" />
          Change name
        </Button>
      </div>
    </div>
  );
}
