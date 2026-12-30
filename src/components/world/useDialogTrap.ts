// useDialogTrap — focus trap + focus return for a modal dialog
// (W3C APG Dialog (Modal) pattern, hourly deep-research run 44,
// building the run-40 accessibility brief).
//
// The two halves of the contract the three world dialogs were
// missing: (1) Tab / Shift+Tab never leave the dialog while it is
// open, (2) when it closes, focus returns to the element that
// invoked it — never to <body>.
//
// Why the trigger is remembered by focusin, not by reading
// document.activeElement on open: the dialogs move focus inside
// themselves on mount (search autoFocus, helper 60 ms timer,
// lightbox autoFocus on the close button), and React applies that
// focus during commit — before any open-effect could read the
// trigger. So while the dialog is CLOSED this hook tracks the last
// element focused OUTSIDE it; on open that value is frozen as the
// trigger. Escape is deliberately NOT handled here: every dialog
// already closes on Escape through its own listener.
//
// resolveReturn lets the caller name the return target when it
// knows the invoker better than focus history does (the helper's
// Ask button, which a Safari mouse click never focuses). It
// receives the remembered trigger and returns the element to focus;
// the hook focuses it only when it is still in the document.
import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null,
  );
}

export function useDialogTrap(
  open: boolean,
  dialogRef: React.RefObject<HTMLElement | null>,
  resolveReturn?: (remembered: HTMLElement | null) => HTMLElement | null,
) {
  const triggerRef = useRef<HTMLElement | null>(null);
  const resolveRef = useRef(resolveReturn);
  resolveRef.current = resolveReturn;

  // While closed, remember the last focus outside the dialog.
  // The check is the dialog's ROLE, not the dialog ref: the ref is
  // still null when a dialog's autoFocus fires in the same commit
  // the dialog mounts (the gallery lightbox's close button) — the
  // old ref-based check recorded that button as the "trigger", and
  // on close focus fell to <body> because the button had unmounted.
  // A focused element inside ANY role=dialog is never a trigger.
  useEffect(() => {
    if (open) return;
    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el || !(el instanceof HTMLElement)) return;
      if (el.closest('[role="dialog"]')) return;
      triggerRef.current = el;
    };
    document.addEventListener('focusin', onFocusIn);
    return () => document.removeEventListener('focusin', onFocusIn);
  }, [open]);

  // While open, wrap Tab inside the dialog; on close, return focus.
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = focusables(dialog);
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!dialog.contains(active)) {
        // Focus escaped the dialog (or never entered it) — pull it back.
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      const remembered = triggerRef.current;
      const target = resolveRef.current
        ? resolveRef.current(remembered)
        : remembered;
      if (target && target.isConnected) target.focus();
    };
  }, [open, dialogRef]);
}
