# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers and recruiters (mostly Germany/EU) evaluating a Senior Platform Engineer / DevSecOps candidate. They skim first, then decide whether to open the CV and get in touch. Other audiences (engineering peers, consulting clients) are not primary and were not confirmed.

## Product Purpose

A personal portfolio for Hieu Le, Senior Platform Engineer · DevSecOps (Kubernetes, GitOps and security automation for regulated, multi-cloud platforms). A successful visit ends with the visitor contacting Hieu, and remembering the AI-assisted engineering angle.

## Positioning

Confirmed differentiators Hieu would stand behind in an interview:

- Platforms for regulated, multi-cloud environments (German public administration, GDPR-compliant highly available databases, StackIT / Azure / AWS, hardened Kubernetes delivered via GitOps).
- LLM platforms in production (architectural decision-maker for an LLM system; M.Sc. thesis on LLM and RAG systems).
- An agent-driven engineering workflow (Claude Code, Antigravity, multi-agent harnesses with written rules and independent verification).

## Operating Context

Visitors arrive from LinkedIn, email or a recruiter's shortlist, usually on desktop, often on mobile. The CV (`public/Hieu_Le_CV.pdf`) is the document of record; the site exists to get people to read and trust it. Copy, links, stages and tools live in `src/content.ts`; the long-form CV text lives in `cv/data.ts` and the PDF is built with `npm run cv`.

## Capabilities and Constraints

- Static site on GitHub Pages: vanilla TypeScript, Vite, three.js. No framework.
- A scroll-driven 3D delivery pipeline (Code, Build, Scan, Deploy, Run, Observe) followed by a security "shield" scene, over a page that stays readable without WebGL, without JavaScript, and with reduced motion.
- Hard constraints, enforced by tests and CI: strict Content-Security-Policy with no inline script or third-party origins; zero third-party requests; size budgets (entry JS 20 kB, all JS 200 kB, CSS 12 kB, gzip).
- Open decision: the CI test job is currently removed from the workflow, so the Playwright smoke tests run locally only.

## Evidence on Hand

- Real employment history, projects, certifications and education in `src/content.ts` and the CV PDF.
- No testimonials, customer logos, metrics or case-study numbers exist; none may be invented.
- The AI-assisted engineering copy (`ai` in `src/content.ts`) is an unreviewed draft written from the author's tooling setup; every claim needs the author's confirmation before it is treated as evidence.

## Product Principles

1. The CV is the document of record; the site earns the click and must never contradict it.
2. Show security and platform discipline by practising it: constraints (CSP, zero third-party requests, budgets) are product features, not implementation details.
3. Every claim is one the author can defend in an interview; unreviewed or inferred claims are labelled as drafts.
4. A visitor who skims for one minute must still learn who Hieu is, what Hieu does and how to reach Hieu, with or without WebGL, JavaScript or motion.

## Accessibility & Inclusion

Reduced-motion users get a static, compact layout; the page works without JavaScript and without WebGL. A skip link and keyboard focus styles exist. No formal standard (e.g. WCAG level) has been set; that is undecided.
