
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# MUSEUM OF SOUND — Project Instructions

## 1. Project Identity

MUSEUM OF SOUND is an immersive digital music museum.

It is not a standard music streaming website, dashboard, or generic portfolio.

The experience should feel like entering a beautifully designed physical museum dedicated to music, artists, albums, sound, and emotion.

Every major feature should contribute to the feeling of exploration and discovery.

Primary priorities:
- Visual excellence.
- Engineering quality.
- Emotional storytelling.

Support desktop and mobile equally.

## 2. Technology Stack

Use the existing project dependencies and their installed versions.

Core technologies:
- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS v4.
- Three.js.
- React Three Fiber.
- Drei.
- GSAP.
- Lucide React.
- Web Audio API.

Planned integrations:
- Supabase for authentication, database, and storage.
- Vercel for deployment.
- Blender for original 3D assets.

Never upgrade or replace dependencies without first explaining why and obtaining approval.

Do not install unnecessary packages.

## 3. Design Direction

The visual identity should be cinematic, atmospheric, elegant, and experimental.

Primary palette:
- Obsidian black: #08080B.
- Dark charcoal: #111116.
- Elevated surface: #191820.
- Soft white: #F4F0FA.
- Purple accent: #A78BFA.
- Electric blue: #648CFF.
- Muted amber: #D8A96B.

Design principles:
- Strong visual hierarchy.
- Editorial typography.
- Generous negative space.
- Subtle glass effects.
- Controlled gradients and lighting.
- Carefully composed layouts.
- Smooth and intentional transitions.
- Premium visual details without excessive decoration.

Avoid:
- Generic SaaS dashboard designs.
- Excessive glowing borders.
- Unnecessary gradients.
- Overused glassmorphism.
- Random animations.
- Cluttered layouts.
- Generic AI-generated website aesthetics.

Every screen should have a clear visual purpose.

## 4. Architecture

Follow the existing modular folder structure.

Important locations:

- `src/app/` — routes and layouts.
- `src/components/ui/` — reusable UI primitives.
- `src/components/layout/` — navigation and page structure.
- `src/components/museum/` — museum-specific experiences.
- `src/components/artists/` — artist exhibitions.
- `src/components/albums/` — album experiences.
- `src/components/audio/` — audio interfaces.
- `src/components/three/scenes/` — 3D environments.
- `src/components/three/objects/` — reusable 3D objects.
- `src/components/three/effects/` — visual effects.
- `src/hooks/` — reusable React hooks.
- `src/lib/` — utilities and integrations.
- `src/lib/supabase/` — Supabase configuration.
- `src/data/` — structured exhibition data.
- `src/types/` — shared TypeScript types.
- `src/animations/` — animation utilities.
- `src/config/` — application configuration.
- `public/models/` — GLB and GLTF assets.
- `public/textures/` — textures.
- `public/images/` — images.
- `public/audio/` — authorized audio assets.
- `public/fonts/` — approved local fonts.

Use the `@/` import alias.

Keep components modular and reusable.

Do not put the entire application inside one large component or JavaScript file.

Do not create unnecessary abstractions.

## 5. Coding Standards

- Use TypeScript throughout the application.
- Prefer strict typing.
- Avoid `any`.
- Keep components small and focused.
- Use descriptive names.
- Separate data, presentation, and application logic.
- Reuse existing utilities where appropriate.
- Handle loading, error, and empty states.
- Remove unused imports and dead code.
- Do not use placeholder implementations without clearly identifying them.

Before editing a file, inspect its existing contents.

Do not overwrite working functionality without understanding its purpose.

## 6. Next.js and React Rules

- Use the App Router conventions supported by the installed Next.js version.
- Read relevant installed Next.js documentation before implementing Next.js-specific features.
- Use Server Components by default.
- Add `"use client"` only when browser APIs, state, event handlers, or client-side libraries require it.
- Keep client components as small as practical.
- Do not access browser-only APIs during server rendering.
- Follow current conventions for metadata, routing, layouts, and dynamic imports.
- Avoid deprecated APIs.

## 7. Three.js and 3D Rules

The 3D environment is a central part of this project.

- Use React Three Fiber for React-based 3D scenes.
- Use Drei when it meaningfully simplifies implementation.
- Separate 3D scenes, objects, materials, and effects.
- Reuse geometries and materials where possible.
- Prefer optimized GLB assets exported from Blender.
- Use lazy loading for expensive 3D experiences.
- Avoid unnecessarily complex geometry.
- Keep mobile rendering in mind.
- Provide graceful fallbacks when 3D is unavailable.
- Clean up resources and event listeners.
- Avoid unnecessary React re-renders inside animation-heavy scenes.

Do not make every page a 3D scene.

Use 3D where it adds meaningful immersion.

## 8. Animation and Interaction

GSAP is the primary animation library for cinematic sequences.

Animations should feel deliberate and polished.

- Avoid excessive motion.
- Prefer smooth transitions.
- Respect reduced-motion preferences.
- Avoid competing animation systems on the same element.
- Clean up GSAP timelines and ScrollTrigger instances.
- Ensure interactions work with keyboard and touch.
- Never sacrifice responsiveness for visual effects.

## 9. Audio and Copyright

Music is central to the museum experience.

Use:
- Official artist and platform embeds.
- Properly authorized audio.
- Original or licensed sound assets.
- User-owned audio uploads where supported.

Never download, rip, or redistribute copyrighted music.

Do not bypass streaming-platform restrictions or access private platform controls.

The Sound Lab visualizer must use original, licensed, or user-authorized audio.

Do not assume that every Spotify or YouTube stream can be accessed through the Web Audio API.

## 10. Initial Exhibition Direction

Initial artist exhibitions:

- Dua Lipa — disco futurism and contemporary pop.
- The Weeknd — neon noir and atmospheric storytelling.
- Justin Bieber — emotional and contemporary pop.
- Zubeen Garg — Assamese musical culture, nostalgia, and legacy.

Each artist exhibition should have its own visual identity.

Do not reuse the same layout and merely change the artist's name and image.

Use original visual compositions and properly licensed assets.

## 11. Performance

Performance is a design requirement.

Targets:
- Aim for fast initial page loading.
- Target 60 FPS on capable desktop hardware.
- Aim for stable 30–60 FPS on mobile, depending on device capability.
- Lazy-load heavy scenes.
- Compress 3D assets and textures.
- Avoid unnecessarily large bundles.
- Reduce expensive post-processing on mobile.
- Use responsive rendering quality.
- Provide lightweight alternatives for lower-powered devices.

Measure performance instead of assuming it is good.

## 12. Accessibility and Responsiveness

- Design mobile and desktop experiences deliberately.
- Support keyboard navigation.
- Use semantic HTML.
- Provide accessible labels.
- Maintain sufficient contrast.
- Respect reduced-motion settings.
- Do not rely exclusively on color to communicate information.
- Ensure interactive elements have usable touch targets.

## 13. Backend and Security

When Supabase is introduced:

- Keep service-role credentials server-side.
- Never expose secrets in client components.
- Use Row Level Security.
- Validate user input.
- Restrict access to private collections and user content.
- Never trust client-side authorization alone.

Use environment variables for credentials.

Never commit `.env.local` or secret keys.

## 14. AI Agent Workflow

Before implementing a feature:

1. Inspect the relevant existing files.
2. Understand the current architecture.
3. Read the relevant installed documentation.
4. Explain the implementation approach.
5. Make focused changes.
6. Check TypeScript and lint errors.
7. Verify the result in the browser where applicable.

Do not rewrite unrelated files.

Do not replace the architecture without approval.

Do not fabricate successful tests or claim functionality has been verified when it has not.

When instructions conflict, preserve the user's explicit requirements and the installed framework's current requirements.

## 15. Development Philosophy

Build the project incrementally.

Prioritize a working, polished foundation before expanding features.

Do not rush into implementing every planned feature simultaneously.

The final experience should feel like a carefully curated digital museum, not a collection of unrelated demos.

Maintain visual consistency, technical quality, and emotional storytelling across the entire application.
