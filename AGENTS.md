<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Strict UI & Styling Rules
- **No Custom Component Classes:** Do not write custom semantic CSS classes (e.g., do not create `.my-custom-button` or `.dashboard-grid`).
- **Utility-First Only:** Write 100% of styling inline within React components using native Tailwind CSS utility classes (`className="..."`).
- **Leverage Themes:** You may only reference the pre-defined CSS variables in the root (like `bg-zinc-950` or custom variables defined in `:root`) using standard inline Tailwind syntax.
- **Keep CSS Clean:** The `globals.css` file should only house the base `:root` tokens, `@keyframes` definitions, and global element resets. All layout architecture must happen in the components.
- **Animation Classes:** Small reusable animation utility classes (e.g., `.animate-fade-up`) are acceptable in `globals.css` since Tailwind doesn't generate them. Keep them minimal.
- **Inspiration:** Follow the v0.dev / shadcn/ui pattern where all styling lives directly inside React `.tsx` files as utility classes.
