# AI Usage Log

## Prerender error

- **Tool used:** Claude Code
- **Date:** 12 December 2026
- **Purpose:** Fix a Next.js prerender error on `/projects/[slug]`, caused by `usePathname()` in `NavBar`
- **Outcome:** Claude suggested and added `generateStaticParams`, which fixed the error

## Contact form

- **Tool used:** Claude Code
- **Date:** 15 December 2026
- **Purpose:** Hints and tips while building the contact form
- **Outcome:** Suggested Resend for sending email, and gave guidance on using a Next.js Server Action and `useActionState` to submit the form and show feedback

## Background grid styling

- **Tool used:** Claude Code
- **Date:** 15 December 2026
- **Purpose:** Make the `bg-grid` background blend in better
- **Outcome:** Suggested a radial gradient layer that fades the grid into the background color towards the edges

## Typewriter animation

- **Tool used:** Claude Code
- **Date:** 15 December 2026
- **Purpose:** Adapt the typewriter animation to the number of characters passed to the component
- **Outcome:** The animation timing now adjusts to the length of the text
