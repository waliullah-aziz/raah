import type { ReactNode } from 'react';

// <Ltr> — an isolated left-to-right run inside RTL prose (session9).
// A <span dir="ltr"> is isolating by definition (W3C inline-bidi
// markup): the run inside it cannot be reordered by the sentence around
// it. Used for bare digit lists (seat numbers), phone numbers (a leading
// '+' is neutral and lands at the wrong end in RTL — audit 2, N5), and
// any other identity string that must never reorder. The pattern follows
// rotembenzur/EnglishApp's bidi.tsx <Ltr> component.
export function Ltr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span dir="ltr" className={className}>
      {children}
    </span>
  );
}
