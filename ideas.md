# ClientSphere CRM — Design Directions

## Three approaches considered

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| Executive Ledger | A sharply structured operations workspace inspired by premium financial terminals and editorial report design. It signals calm authority through strong hierarchy and carefully measured density. | 0.07 |
| Coastal Systems | A light, spatial product environment that uses sky-blue light, slate anchors, and layered card planes to make busy customer work feel composed. | 0.04 |
| Signal Room | A dark, technical command center with restrained luminous data accents and high-contrast information surfaces. | 0.09 |

## Chosen approach: Executive Ledger

### Design Movement
**Contemporary Swiss editorial systems** translated into an enterprise workspace: rigorous typographic hierarchy, asymmetric data composition, and intentional, quietly premium details.

### Core Principles
1. **Confident hierarchy:** large condensed display typography acts as a navigational landmark; operational data remains compact and quietly readable.
2. **Structured calm:** slate surfaces, clear dividers, and disciplined spacing ensure a high-density CRM never feels noisy.
3. **Useful contrast:** navy is reserved for anchoring navigation and decisive actions, while sky blue signals live activity and momentum.
4. **Human signals:** initials, live dots, activity summaries, and personal notes keep customer data recognizably human.

### Color Philosophy
The portal starts on a soft cloud field, creating breathing room around the work. **Midnight navy** provides the dependable command layer, while **slate gray** organizes documentation and context. **Sky blue** appears only where attention is earned—active records, directional metrics, and progress—so it retains a sense of forward motion instead of becoming decorative.

### Layout Paradigm
The product is organized as a **permanent command rail + editorial workspace**. Rather than placing every element in uniform, centered cards, the main area uses an offset greeting panel, an asymmetric overview row, a dense contact table, and a horizontal pipeline workspace. The profile opens as a side dossier so users retain their working context.

### Signature Elements
- A **double-square orbit mark** that represents relationships collecting around a shared customer center.
- **Ink rules:** fine navy and slate separator lines that structure dashboard regions with report-like confidence.
- **Signal chips:** pale blue, compact status labels with a small leading dot for current state and activity.

### Interaction Philosophy
Interactions should feel like operating a focused desk: direct, fast, and legible. Filter and navigation states receive crisp color shifts; selecting a customer opens an anchored dossier instead of disrupting the work surface. Dragging a pipeline card gives clear, modest physical feedback.

### Animation
Use a 160–220 ms crisp ease-out for hover, active, and panel transitions. On load, the greeting and workspace sections rise 6px with a short stagger and fade in. The customer dossier slides in from the right at 260 ms, and Kanban cards use transform-only lift feedback. Respect reduced-motion preferences by removing nonessential motion.

### Typography System
**Space Grotesk** is the display and interface voice: compact, contemporary, and analytical. **DM Sans** carries long-form customer detail and table labels for comfortable reading. Use Space Grotesk 600–700 for page headings and KPI values; DM Sans 400–600 for metadata, body copy, and controls. Avoid generic interface typography and avoid all-caps blocks longer than a short label.

### Brand Essence
**ClientSphere is the relationship command desk for SaaS teams that need customer context, not more customer noise.**

**Personality:** exacting, composed, observant.

### Brand Voice
Headlines are concise, factual, and active. CTAs are specific about their result; microcopy makes next steps obvious without theatrics.

> “Good morning, Maya. Your customer motion is in focus.”

> “Review 8 accounts that need a response this week.”

### Wordmark & Logo
The mark is a **bold, text-free orbit symbol**: two offset rounded squares connected at one corner, framing a central blue point. It communicates a client ecosystem with a crisp geometry that remains clear as an app icon. The wordmark pairs the mark with a custom-spaced **ClientSphere** setting in Space Grotesk.

### Signature Brand Color
**Sphere Blue — #2696E8**: a direct, high-clarity blue that is used selectively for meaningful activity, progress, and decisive calls to action.

## Style Decisions

- **Executive Ledger surfaces** use ink rules, measured corner radii, and report-like sections instead of soft, floating card stacks.
- The **double-square customer orbit** appears as a structural marker in the command panel and dossier, reinforcing relationship context without becoming decorative clutter.
- **Sphere Blue** remains reserved for active states, progress, live signals, relationship nodes, and primary actions; navy and slate carry the primary structural mood.
- Customer dossiers follow the same editorial density as the main desk, using strong type, asymmetric account data, and deliberate rule-based separation.
- **Status color rule:** Sphere Blue denotes active or in-progress work; navy and slate carry structure; rose is reserved for genuine risk.
- **Arabic report treatment:** right-to-left alignment is paired with asymmetric fact blocks and firm navy rules so localized pages retain the same operating-desk character.
- **Bilingual command-desk pass:** both language routes use the same oversized editorial landmarks, report bands, and double-square orbit with one Sphere Blue point to prevent localization from becoming a mirrored afterthought.
