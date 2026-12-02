import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { CheckIcon, UserIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { USERNAME, claimUsername, cleanUsername, isValidUsername } from "@/lib/auth";

/*
 * The name picker. It opens by itself the first time someone arrives without
 * a name, and again from the player card to change it. The name is kept in
 * this browser, so there's nothing to wait on: Enter and you're in.
 */
export function NameDialog(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current: string | null;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(props.current ?? "");
  const [error, setError] = useState<string | null>(null);
  const valid = isValidUsername(name);

  /* Start from the current name each time it opens. */
  useEffect(() => {
    if (props.open) {
      setName(props.current ?? "");
      setError(null);
    }
  }, [props.open, props.current]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!valid) return;
    try {
      claimUsername(name);
      props.onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save that name. Try again.");
      input.current?.select();
    }
  };

  const hint =
    error ??
    (valid
      ? "Looks good"
      : name.length >= USERNAME.min
        ? "That one's reserved. Try another"
        : `${USERNAME.min}–${USERNAME.max} letters, numbers or underscores`);

  return (
    <DialogPrimitive.Root open={props.open} onOpenChange={(open) => props.onOpenChange(open)}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 isolate z-50 bg-black/50 backdrop-blur-[3px] duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Popup
          initialFocus={input}
          className="fixed top-1/2 left-1/2 z-50 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[14px] border border-[#242424] bg-[#121212] px-[18px] pt-[18px] pb-[18px] font-sans text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_24px_48px_-16px_rgba(0,0,0,0.7),0_2px_6px_rgba(0,0,0,0.4)] outline-hidden duration-150 ease-out data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <DialogPrimitive.Close
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-3 right-3 text-white/80 hover:text-white"
              />
            }
          >
            <XIcon size={14} weight="bold" />
            <span className="sr-only">Later</span>
          </DialogPrimitive.Close>
          <DialogPrimitive.Title className="m-0 text-lg leading-tight font-bold text-white">
            {props.current ? "Change your name" : "Pick a name to play"}
          </DialogPrimitive.Title>
          <DialogPrimitive.Description className="mt-1.5 text-[13px] leading-normal text-white/80">
            It's how the island will know you. No sign-up: just a name and you're ashore.
          </DialogPrimitive.Description>

          <form onSubmit={submit} className="mt-4">
            <InputGroup>
              <InputGroupAddon>
                <UserIcon size={15} weight="fill" />
              </InputGroupAddon>
              <InputGroupInput
                ref={input}
                id="username"
                name="username"
                autoComplete="username"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="done"
                maxLength={USERNAME.max}
                placeholder="your_name"
                aria-describedby="username-hint"
                aria-invalid={!!error}
                value={name}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => {
                  setName(cleanUsername(e.currentTarget.value));
                  setError(null);
                }}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton type="submit" variant="default" size="sm" disabled={!valid}>
                  {props.current ? "Save" : "Play"}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <p
              id="username-hint"
              aria-live="polite"
              className={cn(
                "mt-2.5 mb-0 flex items-center gap-1.5 text-xs",
                valid && !error ? "text-white/90" : "text-white/80",
              )}
            >
              {valid && !error && <CheckIcon size={12} weight="bold" />}
              {hint}
            </p>
          </form>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
