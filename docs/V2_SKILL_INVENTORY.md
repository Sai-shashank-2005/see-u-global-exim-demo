# V2 Skill Inventory — SEEU Global Exim

Every skill below was evaluated, scanned via `skills.sh` security checks (`Gen`, `Socket`, `Snyk`), installed into project-local `.agents/skills/`, read in full, and applied directly during V2 architecture and implementation.

| Skill | Source | Security Rating | Purpose & Concrete Usage in V2 |
|---|---|---|---|
| `astro-developer` | `withastro/astro` (Official Astro) | Gen Safe · 0 Socket alerts · Low Risk | Guided strict client/server/build separation and clean `.astro` component boundaries (`BrandLogo`, `PageTransition`, `ClientRouter`) |
| `gsap-core` | `greensock/gsap-skills` (Official GreenSock) | MIT · Official Repo | Enforced `transform` aliases (`x`, `y`, `scale`, `yPercent`), `autoAlpha`, `gsap.matchMedia()` for reduced-motion/breakpoint motion, and `immediateRender: false` rules |
| `gsap-scrolltrigger` | `greensock/gsap-skills` (Official GreenSock) | MIT · Official Repo | Enforced top-to-bottom ScrollTrigger creation order, `ScrollTrigger.refresh()` after swaps/image loads, and complete cleanup in `astro:before-swap` |
| `gsap-timeline` | `greensock/gsap-skills` (Official GreenSock) | MIT · Official Repo | Used `gsap.timeline({ defaults })` with labels and relative position parameters (`<`, `+=`) for the branded preloader and internal page-transition curtain |
| `gsap-performance` | `greensock/gsap-skills` (Official GreenSock) | MIT · Official Repo | Enforced GPU compositor-only animations (`transform` + `opacity`), `gsap.quickTo()` for subtle desktop magnetic buttons, and no blanket `will-change` |
| `frontend-design` | `anthropics/skills` (Official Anthropic) | Gen Safe · 0 Socket alerts · Low Risk | Eliminated generic SaaS card grids, restrained decorative accents, strengthened editorial typography contrast, and avoided cliché template styling |
| `accessibility` | `addyosmani/web-quality-skills` | Gen Safe · 0 Socket alerts · Low Risk | Applied WCAG 2.2 AA rules: `:target` / `:focus` `scroll-margin-top`, 44px touch targets, semantic landmarks, `aria-live` RFQ validation, `prefers-reduced-motion` |

### Rejected / Excluded Candidates
- **React-only UI component skills (`gsap-react`, `inspira-ui`):** Rejected because Astro `.astro` templates handle >98% of DOM rendering with minimal client JavaScript; adding React just for UI effects would inflate bundle size unnecessarily.
- **Third-party unverified animation bundles (`barba-js`, `locomotive-scroll`):** Rejected in favor of Astro's official `ClientRouter` (`astro:transitions`) paired with GSAP + ScrollTrigger.
