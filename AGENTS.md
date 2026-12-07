<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep marketing-page visual values in semantic tokens; this preserves consistent theming across sections.
- Keep the “Como funciona” section as a full-width dark band with a constrained two-column content grid; this preserves the approved visual transition and hierarchy.
- Keep the growth-program section directly before the footer with a compact transition: no organic curve divider and small paddings between the cards and the footer; this preserves the approved page ending.

- Keep affiliate and ambassador details on the dedicated programs route; the homepage growth section remains a single compact entry point.

- Keep the offer card's integrations in one full-width footer row below the two feature columns, with official brand logos instead of a favicon strip; this keeps a single line of logos and an edge-to-edge divider.
- Serve site images as real bundled files under `src/assets/` (imported by Vite), not `.asset.json` CDN pointers: the site is also deployed on Vercel, where Lovable's `/__l5e/...` asset paths do not exist and images break.
- Checkout links that vary by hostname are resolved client-side via `useCheckoutUrl()` in `src/lib/vupia-config.ts` (default in SSR/first render, swapped in useEffect) to avoid hydration mismatches; never read `window.location` during render.
- Render the homepage marketplace overview independently from the robot setup steps, reusing bundled store logos; this allows both sections to coexist without replacing either.
- Keep the animated resource illustrations in their own browser-safe component with effect-driven timers and reduced-motion support; this preserves SSR-safe rendering and the original animation sequences.
- Keep the WhatsApp setup animation in a browser-safe demonstration component with a fixed-height stage, cleaned-up timers, pause control, and reduced-motion support; this prevents layout shifts and real connection side effects.
- Keep offer configuration and robot activation demos in browser-safe, fixed-height components with effect-driven action sequences, pause controls, and static completed states for reduced motion; this shows the workflow without real sends or layout shifts.
- Keep Meta Pixel initialization and page views behind the advertising permission in `src/lib/consent.ts`; the shared root mounts its privacy controls so refusals also apply across pages and tabs.
- Load the Meta SDK into the document head only after permission; never add an unconditional noscript pixel, which bypasses the consent gate.
