# ClientSphere CRM Portal

## Overview
ClientSphere is the relationship command desk for SaaS teams that need customer context, not more customer noise. Built with an "Executive Ledger" design approach, it is a sharply structured operations workspace inspired by premium financial terminals and editorial report design. It signals calm authority through strong hierarchy and carefully measured density.

## Key Features
- **Bilingual Interface**: Full Arabic (RTL) and English support with a persistent language toggle in the header.
- **Customer Directory**: View and filter accounts. Export the directory securely to Arabic-safe CSV and print-ready PDF.
- **Revenue Pipeline**: Interactive Kanban-style pipeline with explicit drag-and-drop feedback and visual state updates.
- **Customer Dossier**: Detailed customer profile side-panel that slides in, allowing deep dives into account history without losing context of the main workspace.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS (v4), Framer Motion, Radix UI primitives.
- **Backend**: Express (Node.js).
- **Language**: TypeScript.
- **Package Manager**: pnpm.

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [pnpm](https://pnpm.io/)

### Installation

1. Install all dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server (Frontend and API):
   ```bash
   pnpm run dev
   ```

3. Build for production:
   ```bash
   pnpm run build
   ```

4. Start the production server:
   ```bash
   pnpm run start
   ```

## Design Philosophy
- **Confident hierarchy:** Large condensed display typography acts as a navigational landmark.
- **Structured calm:** Slate surfaces, clear dividers, and disciplined spacing ensure a high-density CRM never feels noisy.
- **Useful contrast:** Navy is reserved for anchoring navigation, while Sphere Blue (#2696E8) signals live activity and momentum.

## License
MIT
