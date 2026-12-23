<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The homepage is one SSR route composed from `src/components/site/*`; section copy and lists live in `src/components/site/data.ts`. Why: content edits stay in one place.
- Scroll motion is GSAP ScrollTrigger + Lenis, set up once in `site-motion.tsx` and driven by `data-lines`, `data-reveal`, `data-stagger`, `data-parallax`, `data-rule` attributes; `motion` is used only for nav state transitions. Why: one timing system, and every animation is skipped under `prefers-reduced-motion`.
- The 3D hero (`hero-scene.tsx`, three.js + React Three Fiber) is loaded with `React.lazy` behind `<ClientOnly>` and lit by in-code `Lightformer`s, never a remote environment preset. Before changing it, read the `3d-game` skill when it is in your skill list. Why: the canvas must stay off the server, and rendering faults have non-obvious causes.
- Colours, gradients and fonts are tokens in `src/styles.css`; components use them, except three.js material colours.
