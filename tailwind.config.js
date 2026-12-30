/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      /* Brand display font — Sora carries the RAAH wordmark and key headings
         (loaded in index.html). Body text keeps the system stack. */
      fontFamily: {
        display: ['Sora', 'Inter', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      /* Motion tokens (Motion & Experience charter): TSX speaks the same
         timing language as index.css. Values are the CSS vars defined in
         :root — change a token there and both layers move together.
         Numeric Tailwind durations (duration-200 etc.) remain available
         but new code should use the named tokens. */
      transitionDuration: {
        press: 'var(--dur-press)',
        fast: 'var(--dur-fast)',
        hover: 'var(--dur-hover)',
        base: 'var(--dur-base)',
        complex: 'var(--dur-complex)',
        hero: 'var(--dur-hero)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        spring: 'var(--ease-spring)',
        out: 'var(--ease-out)',
      },
    },
  },
  plugins: [],
};
