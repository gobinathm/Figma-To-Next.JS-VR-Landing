# Light VR Landing Page

A vibe-coded, production-ready Next.js conversion of a virtual reality landing page concept from Figma Community. The project includes a responsive homepage and a separate community page, with local assets exported from the design and styled with Tailwind CSS.

This sample was built through an AI-assisted Figma-to-code workflow, using Codex to inspect the design, generate the Next.js structure, wire responsive components, export assets, and verify the build.

## Figma Source

Original community design:

https://www.figma.com/community/file/1100751527569288223

The implementation was built from the provided Figma design file and uses the visual assets available in the design.

## Tech Stack

- Next.js 14 App Router
- TypeScript with strict mode
- Tailwind CSS
- Lucide React
- next/image for optimized image rendering

## Vibe Coding Workflow

This project was vibe coded from a Figma Community design into a deployable website.

Tools used:

- Codex for AI-assisted implementation
- Figma MCP/design inspection for layout, typography, colors, and assets
- Next.js App Router for the website structure
- Tailwind CSS for responsive styling and design tokens
- Cloudflare Pages static export configuration for deployment readiness

The goal of the sample is to show how a visual concept can be quickly translated into a real, responsive web implementation while still keeping the code organized, typed, and deployable.

## Pages

- `/` - VR landing page
- `/community` - community and mixed reality headset page

## Project Structure

```txt
app/
  community/
    page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  Button.tsx
  CommunityPage.tsx
  FigmaImage.tsx
  Header.tsx
  LandingPage.tsx
lib/
  assets.ts
  content.ts
  utils.ts
types/
  content.ts
public/
  assets/
    figma/
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Deploying To Cloudflare Pages

This project is configured as a static Next.js export, which is the simplest fit for Cloudflare Pages because the site does not use SSR, API routes, or server-only runtime features.

Use these Cloudflare Pages build settings:

```txt
Framework preset: Next.js (Static HTML Export)
Build command: npx next build
Build output directory: out
Root directory: /
```

After a successful deploy, Cloudflare Pages serves the generated static files from the `out` directory.

## Verification

The project has been checked with:

```bash
npm run typecheck
npm run lint
npm run build
```

## Notes

This repository is intended as a sample Figma-to-Next.js implementation. The design credit belongs to the original Figma Community author and source linked above.
