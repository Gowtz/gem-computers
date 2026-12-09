# AGENTS.md — Engineering & Design Guidelines

This document defines the architectural, animation, 3D, and content rules for the **Gem Computers** landing page. All contributors and coding agents must follow these guidelines.

## 1. Core Creative & Technical Philosophy

- **Scroll-Driven Storytelling:** The entire page is built around the *"Inside the World of Technology"* narrative. Major animations must be scrubbed by actual scroll position via **GSAP ScrollTrigger**, not triggered as simple viewport fade-ins.
- **Natural Scroll Behavior:** Integrate **Lenis** with GSAP ScrollTrigger (`gsap.ticker` + `ScrollTrigger.update`). Never hijack mouse-wheel/touch scrolling or trap the user in forced scroll steps.
- **Reversibility:** Every scrubbed timeline must reverse smoothly when scrolling upward.
- **Accessibility:** Respect `prefers-reduced-motion` across both GSAP timelines and 3D camera/object motion.

## 2. Animation Engine Rules

- **Primary Engine:** GSAP + ScrollTrigger is the single source of truth for scroll choreography, pinned sections, masked transitions, SVG line animations, and 3D camera/object state interpolation.
- **No Conflicting Libraries:** Never animate the same DOM or 3D element with both GSAP and Framer Motion.
- **Framer Motion Scope:** Reserve Framer Motion strictly for small, self-contained UI interactions (e.g., mobile navigation drawer, modal/quote sheet, button hover/tap states).
- **Cleanup:** Always wrap GSAP setup inside `gsap.context()` within React `useEffect` / `useLayoutEffect` and revert it on unmount.

## 3. 3D & React Three Fiber Guidelines

- **Realistic Hardware Craft:** Build recognizable, detailed hardware assemblies (PC case, motherboard, GPU, RAM modules, CPU cooler, laptop, CCTV camera, router, network switch) with PBR materials, metallic/graphite finishes, studio environment lighting, and realistic shadows.
- **No Cheap Substitutes:** Do not use emojis or bare unstyled primitive boxes as substitutes for hardware models, and do not hotlink external 3D model URLs that may break. Keep all assets/geometries self-contained and local.
- **Performance First:**
  - Dynamically import heavy 3D sections (`next/dynamic` with `ssr: false`).
  - Avoid React state updates per frame (`setState` inside `useFrame`). Mutate Three.js refs directly from GSAP-driven progress objects.
  - Dispose geometries, materials, and textures on unmount.
  - Keep post-processing minimal and purposeful.
- **Responsive Adaptation:**
  - Desktop: Full pinned 3D scenes and detailed component choreography.
  - Tablet/Mobile: Scale down 3D complexity, prevent horizontal overflow, ensure pinned sections do not break touch scrolling, and keep Call / WhatsApp CTAs accessible.

## 4. Visual System

- **Palette:** Dark charcoal / near-black background (`#090B0E` / `#0D1015`), graphite surfaces (`#141820`), crisp white and soft-grey typography, electric blue / cyan accents (`#00D4FF` / `#3B82F6`), subtle metallic gradients.
- **Avoid:** Generic SaaS card grids, excessive neon glow, rounded-card clutter, constantly bobbing idle icons, or template-like layouts.

## 5. Content & Placeholder Integrity

- **Unified Business:** Present all services (PC/laptop repair, upgrades, custom builds, CCTV, networking, IT support) as one cohesive technology studio.
- **No Fabricated Claims:** Never invent years of experience, certifications, customer counts, awards, or warranty terms.
- **Centralized Editable Data:** Keep all business contact details, phone/WhatsApp links, address, hours, and replaceable showcase placeholders in `src/lib/constants.ts`.

## 6. Verification Checklist

Before considering any implementation complete:
- `npm run lint` passes with zero errors.
- `npm run build` succeeds cleanly.
- All navigation links, `tel:` links, WhatsApp links, and quote/contact actions function properly.
- ScrollTrigger pinned sections, scrubs, and reverse scrolling work without layout jumps or horizontal overflow.
