# Gem Computers — Cinematic IT Solutions Landing Page

A premium, scroll-driven single-page web experience for **Gem Computers**, a unified computer hardware and IT infrastructure business.

> **Core Narrative:** *"Inside the World of Technology"* — A central 3D computer system and connected hardware ecosystem that transforms, disassembles, and networks as the visitor scrolls.

## Business Scope

Gem Computers provides end-to-end hardware and IT services under one roof:
- **Laptop & Desktop Sales and Repairs** — diagnostics, component-level troubleshooting, and maintenance.
- **Hardware Upgrades & Custom Builds** — custom gaming rigs, professional workstations, and performance optimization.
- **CCTV & Surveillance Systems** — camera installation, DVR/NVR setup, coverage planning, and security maintenance.
- **Networking & Infrastructure** — router and switch configuration, structured LAN cabling, and enterprise/home Wi-Fi.
- **IT Support & Maintenance** — ongoing technical support and unified business IT solutions.

## Technology Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS
- **Scroll & Choreography:** GSAP + ScrollTrigger, Lenis (smooth scrolling)
- **Hardware Visuals:** Layered SVG schematics, CSS perspective transforms, and scroll-drawn vector topologies
- **UI Micro-interactions & Icons:** Framer Motion (UI-only), Lucide React

## Storyboard & Sections

1. **Section 01 — Cinematic Hero:** Full-screen dark studio reveal of a 3D desktop system; scroll rotates the chassis, moves the camera inward, and begins separating components before a cinematic wipe.
2. **Section 02 — Hardware Exploration:** Pinned scroll-driven engineering presentation. Side panel retracts, GPU and RAM elevate, cooling hardware is exposed, and technical callouts animate in sync.
3. **Section 03 — Our Services:** Five choreographed transitions covering Laptop & Computer Services, Custom PC Builds, CCTV & Surveillance, Networking Solutions, and IT Support & Maintenance.
4. **Section 04 — The Connected Experience:** Interactive 3D network topology where desktop, laptop, CCTV cameras, switch, and central router connect with animated signal lines and lighting.
5. **Section 05 — Why Choose Us:** Minimal editorial layout with layered parallax and editable value-proposition blocks.
6. **Section 06 — Our Work / Showcase:** Image-led portfolio with masked transitions across Custom PCs, Repairs, CCTV, and Networking.
7. **Section 07 — Final CTA & Footer:** Converging 3D hardware composition, direct Contact / WhatsApp / Call actions, and complete business footer.

## Planned Architecture

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── navigation/
│   ├── hero/
│   ├── hardware-explorer/
│   ├── services/
│   ├── connected-network/
│   ├── about/
│   ├── showcase/
│   ├── contact/
│   ├── footer/
│   ├── animations/
│   └── three/
├── hooks/
│   ├── useLenis.ts
│   ├── useScrollProgress.ts
│   └── useReducedMotion.ts
├── lib/
│   ├── gsap.ts
│   ├── animations.ts
│   └── constants.ts
└── assets/
    ├── models/
    ├── textures/
    └── images/
```

## Getting Started

> Note: Project scaffolding will be initialized during implementation.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

Editable business details (company name, phone number, WhatsApp link, address, Google Maps URL, business hours, and placeholder copy) will live in `src/lib/constants.ts`.
