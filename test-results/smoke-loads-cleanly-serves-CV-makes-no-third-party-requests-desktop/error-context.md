# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke.spec.ts >> loads cleanly, serves CV, makes no third-party requests
- Location: tests/smoke.spec.ts:5:1

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 1

  Array [
-   "http://localhost:4173",
+   "http://localhost:4199",
  ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#app"
  - navigation "Sections" [ref=e3]:
    - generic [ref=e4]:
      - list [ref=e5]:
        - listitem [ref=e6]:
          - link "AI" [ref=e7] [cursor=pointer]:
            - /url: "#ai"
        - listitem [ref=e8]:
          - link "Experience" [ref=e9] [cursor=pointer]:
            - /url: "#experience"
        - listitem [ref=e10]:
          - link "Projects" [ref=e11] [cursor=pointer]:
            - /url: "#projects"
        - listitem [ref=e12]:
          - link "Contact" [ref=e13] [cursor=pointer]:
            - /url: "#contact"
      - paragraph [ref=e14]:
        - link "CV" [ref=e15] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "Email" [ref=e16] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
  - main [ref=e17]:
    - generic [ref=e18]:
      - paragraph [ref=e19]: $ whoami
      - heading "Hieu Le" [level=1] [ref=e20]
      - paragraph [ref=e21]: Senior Platform Engineer · DevSecOps
      - paragraph [ref=e22]: Kubernetes, GitOps and security automation for regulated, multi-cloud platforms.
      - paragraph [ref=e24]: "pipeline: code → build → scan → deploy → run → observe"
      - paragraph [ref=e25]:
        - link "Download CV (PDF)" [ref=e26] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "AI workflow" [ref=e27] [cursor=pointer]:
          - /url: "#ai"
        - link "LinkedIn" [ref=e28] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hieule148/
        - link "lehieu.jo@gmail.com" [ref=e29] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
        - link "+84 8696 41612" [ref=e30] [cursor=pointer]:
          - /url: tel:+84869641612
    - region "$ ./ai --workflow" [ref=e31]:
      - heading "$ ./ai --workflow" [level=2] [ref=e32]
      - paragraph [ref=e33]: "Claude Code and Antigravity are part of how I plan, build and verify software every day. I engineer the harness around the model: written rules, test gates and independent review keep the result something I can stand behind."
      - generic [ref=e34]:
        - generic [ref=e35]:
          - term [ref=e36]: Claude Code
          - definition [ref=e37]: Daily driver for agentic coding, refactors and reviews. Project rules, custom skills and sub-agents form the harness that encodes how I want work done.
        - generic [ref=e38]:
          - term [ref=e39]: Antigravity
          - definition [ref=e40]: Agent-first IDE run alongside Claude Code inside the same harness of project rules; used for scoping interviews and planning before code is written.
        - generic [ref=e41]:
          - term [ref=e42]: Agent Factory
          - definition [ref=e43]: Multi-agent harness of architect, builder, verifier and tester. Work is gated by written acceptance criteria and live-runtime tests, not by the builder grading itself.
        - generic [ref=e44]:
          - term [ref=e45]: Local models
          - definition [ref=e46]: Ollama coding agents (Gemma, Qwen) and a ComfyUI media stack on a local GPU, wrapped in a sandboxed harness of scoped file and command tools.
        - generic [ref=e47]:
          - term [ref=e48]: MCP tooling
          - definition [ref=e49]: Blender, DaVinci Resolve and 21st.dev wired into the agent harness for 3D, video and UI work.
        - generic [ref=e50]:
          - term [ref=e51]: LLMs in production
          - definition [ref=e52]: "Architectural decision-maker for an LLM platform on Azure Foundry and StackIT: FastAPI service layer, Kubernetes, GitOps. M.Sc. thesis on LLM and RAG systems."
      - heading "$ ls skills/" [level=3] [ref=e53]
      - list [ref=e54]:
        - listitem [ref=e55]: Agent harness engineering
        - listitem [ref=e56]: Claude Code skills
        - listitem [ref=e57]: Sub-agent design
        - listitem [ref=e58]: Prompt and context engineering
        - listitem [ref=e59]: Knowledge-graph context (graphify)
        - listitem [ref=e60]: Agent evals and QA gates
        - listitem [ref=e61]: impeccable
        - listitem [ref=e62]: frontend-design
        - listitem [ref=e63]: browser-qa
        - listitem [ref=e64]: webapp-testing
        - listitem [ref=e65]: ponytail
        - listitem [ref=e66]: hyperframes
        - listitem [ref=e67]: ffmpeg
        - listitem [ref=e68]: blender-mcp
        - listitem [ref=e69]: hf-cli
      - paragraph [ref=e70]: This portfolio was built with Claude Code and ships with a typecheck, a Playwright test harness, bundle-size budgets and a dependency audit.
    - region "$ ./pipeline --stages" [ref=e71]:
      - generic [ref=e72]:
        - heading "$ ./pipeline --stages" [level=2] [ref=e73]
        - list [ref=e74]:
          - listitem [ref=e75]:
            - text: STAGE 1/6 · Code
            - list:
              - listitem [ref=e76]: Python
              - listitem [ref=e77]: FastAPI
              - listitem [ref=e78]: TypeScript
              - listitem [ref=e79]: Kotlin
              - listitem [ref=e80]: Spring
            - list [ref=e81]:
              - listitem: "Achieved: Built Python/FastAPI services between applications and the LLM, plus Kotlin/Spring Boot backends and React/TypeScript frontends."
              - listitem: "Helps: A hybrid backend and platform engineer: application code and the platform it runs on are designed together, not handed over."
              - listitem: "Benefit: An LLM platform in production on Azure Foundry and StackIT, reachable through a clean service layer."
          - listitem [ref=e82]:
            - text: STAGE 2/6 · Build
            - list:
              - listitem [ref=e83]: Docker
              - listitem [ref=e84]: GitHub Actions
              - listitem [ref=e85]: GitLab CI
              - listitem [ref=e86]: Jenkins
            - list [ref=e87]:
              - listitem: "Achieved: Automated the whole image lifecycle, from build to provisioning, in Docker and Kubernetes, with CI/CD on GitLab, Jenkins and GitHub Actions."
              - listitem: "Helps: Releases are produced by the pipeline, not by hand, so every build follows the same path."
              - listitem: "Benefit: Fully automated, repeatable delivery that feeds straight into scanning and deployment."
          - listitem [ref=e88]:
            - text: STAGE 3/6 · Scan
            - list:
              - listitem [ref=e89]: Trivy
              - listitem [ref=e90]: SonarQube
              - listitem [ref=e91]: Renovate
              - listitem [ref=e92]: KMS
              - listitem [ref=e93]: Secret management
            - list [ref=e94]:
              - listitem: "Achieved: Put Trivy and SonarQube on every build, automated code-security and license checks, and added Renovate, KMS-backed encryption and managed secrets."
              - listitem: "Helps: Security runs on every change instead of at the end, and nothing sensitive lives in git."
              - listitem: "Benefit: Vulnerable images and code are stopped at the gate, before anything reaches a cluster."
          - listitem [ref=e95]:
            - text: STAGE 4/6 · Deploy
            - list:
              - listitem [ref=e96]: Terraform
              - listitem [ref=e97]: Helm
              - listitem [ref=e98]: Kustomize
              - listitem [ref=e99]: ArgoCD
              - listitem [ref=e100]: GitOps
            - list [ref=e101]:
              - listitem: "Achieved: Delivered hardened Kubernetes through GitOps (ArgoCD, Helm, Kustomize), with Terraform for infrastructure on StackIT, Azure and AWS."
              - listitem: "Helps: Git is the source of truth: every change to an environment is reviewed, versioned and reproducible."
              - listitem: "Benefit: Design contributions won customer architecture approval for the AI Approval System."
          - listitem [ref=e102]:
            - text: STAGE 5/6 · Run
            - list:
              - listitem [ref=e103]: Kubernetes
              - listitem [ref=e104]: Istio
              - listitem [ref=e105]: AWS EKS
              - listitem [ref=e106]: Azure
              - listitem [ref=e107]: StackIT
            - list [ref=e108]:
              - listitem: "Achieved: Owned the architecture on EKS with Helm and Istio, and ran cloud environments on StackIT and Azure for a German administration."
              - listitem: "Helps: Regulated workloads run on encrypted, highly available multi-datacenter databases that meet GDPR."
              - listitem: "Benefit: Platforms that stay available and compliant across multiple clouds."
          - listitem [ref=e109]:
            - text: STAGE 6/6 · Observe
            - list:
              - listitem [ref=e110]: Prometheus
              - listitem [ref=e111]: Grafana
              - listitem [ref=e112]: ELK
              - listitem [ref=e113]: Promtail
            - list [ref=e114]:
              - listitem: "Achieved: Ran monitoring and logging with Prometheus, Grafana and ELK, plus on-call and incident response for the Deutsche Bahn billing system."
              - listitem: "Helps: Alerts and dashboards show the state of the platform, and on-call has what it needs to respond."
              - listitem: "Benefit: Components held to their SLAs, with multi-account AWS cost and scalability kept under control."
        - generic [aria-hidden] [ref=e115]:
          - paragraph [ref=e123]: STAGE 1/6 · Code
          - paragraph [ref=e124]:
            - text: $
            - generic [ref=e125]: git push → pull request → review
          - generic [ref=e126]:
            - generic [ref=e127]:
              - term [ref=e128]: Achieved
              - definition [ref=e129]: Built Python/FastAPI services between applications and the LLM, plus Kotlin/Spring Boot backends and React/TypeScript frontends.
            - generic [ref=e130]:
              - term [ref=e131]: Helps
              - definition [ref=e132]: "A hybrid backend and platform engineer: application code and the platform it runs on are designed together, not handed over."
            - generic [ref=e133]:
              - term [ref=e134]: Benefit
              - definition [ref=e135]: An LLM platform in production on Azure Foundry and StackIT, reachable through a clean service layer.
          - text: $ ✔ ✔
          - list [ref=e136]:
            - listitem [ref=e137]: Python
            - listitem [ref=e138]: FastAPI
            - listitem [ref=e139]: TypeScript
            - listitem [ref=e140]: Kotlin
            - listitem [ref=e141]: Spring
    - region "Security is a pipeline stage, not an afterthought" [ref=e142]:
      - generic [ref=e143]:
        - generic [ref=e144]:
          - paragraph [ref=e145]: $ trivy fs . && kubectl hardening
          - heading "Security is a pipeline stage, not an afterthought" [level=2] [ref=e146]
          - list:
            - listitem: "[PASS] Trivy and SonarQube gate every build; Renovate keeps dependencies patched."
            - listitem: "[PASS] KMS-backed encryption and managed secrets: nothing sensitive lives in git."
            - listitem: "[PASS] Hardened Kubernetes delivered through GitOps (ArgoCD, Helm, Kustomize)."
            - listitem: "[PASS] GDPR-compliant, encrypted, highly available multi-datacenter databases."
        - paragraph [aria-hidden] [ref=e147]: move the cursor over the shield · click to send a pulse
    - region "$ cat experience.log" [ref=e148]:
      - heading "$ cat experience.log" [level=2] [ref=e149]
      - list [ref=e152]:
        - listitem [ref=e153]:
          - heading "Senior Platform Engineer · Capgemini SE" [level=3] [ref=e154]
          - paragraph [ref=e155]: 07.2025 – now · Düsseldorf, DE
          - list [ref=e156]:
            - listitem [ref=e157]: Hybrid backend/platform engineer on projects for a German administration.
            - listitem [ref=e158]: Run cloud environments (StackIT, Azure Foundry); architectural decision-maker for the LLM system.
            - listitem [ref=e159]: Build Python/FastAPI APIs between services and the LLM.
          - list [ref=e160]:
            - listitem [ref=e161]: Kubernetes
            - listitem [ref=e162]: Terraform
            - listitem [ref=e163]: Trivy
            - listitem [ref=e164]: KMS
            - listitem [ref=e165]: GitOps
            - listitem [ref=e166]: Istio
            - listitem [ref=e167]: Azure Foundry
        - listitem [ref=e168]:
          - heading "Platform Engineer · Haeger Consulting GmbH" [level=3] [ref=e169]
          - paragraph [ref=e170]: 08.2023 – 06.2025 · Bonn, DE
          - list [ref=e171]:
            - listitem [ref=e172]: AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.
            - listitem [ref=e173]: Automated image build to provisioning lifecycle in Docker and Kubernetes.
            - listitem [ref=e174]: GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.
          - list [ref=e175]:
            - listitem [ref=e176]: Terraform
            - listitem [ref=e177]: Kubernetes
            - listitem [ref=e178]: GitOps
            - listitem [ref=e179]: AWS EKS
            - listitem [ref=e180]: ECS
            - listitem [ref=e181]: IAM
        - listitem [ref=e182]:
          - heading "Cloud Engineer · Materna Information & Communications SE" [level=3] [ref=e183]
          - paragraph [ref=e184]: 11.2021 – 08.2023 · Frankfurt, DE
          - list [ref=e185]:
            - listitem [ref=e186]: CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.
            - listitem [ref=e187]: Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.
          - list [ref=e188]:
            - listitem [ref=e189]: TypeScript
            - listitem [ref=e190]: Python
            - listitem [ref=e191]: AWS
            - listitem [ref=e192]: Azure DevOps
        - listitem [ref=e193]:
          - heading "Software Engineer · Pipepredict GmbH" [level=3] [ref=e194]
          - paragraph [ref=e195]: 08.2019 – 12.2021 · Darmstadt, DE
          - list [ref=e196]:
            - listitem [ref=e197]: Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.
          - list [ref=e198]:
            - listitem [ref=e199]: React
            - listitem [ref=e200]: TypeScript
            - listitem [ref=e201]: Python
            - listitem [ref=e202]: Machine Learning
        - listitem [ref=e203]:
          - heading "$ ls certs/" [level=3] [ref=e204]
          - list [ref=e205]:
            - listitem [ref=e206]:
              - generic [ref=e207]: Certified Kubernetes Administrator
              - generic [ref=e208]: The Linux Foundation · 08.2026
            - listitem [ref=e209]:
              - generic [ref=e210]: Certified STACKIT Cloud Engineer
              - generic [ref=e211]: STACKIT · 05.2026
            - listitem [ref=e212]:
              - generic [ref=e213]: AWS Developer Associate
              - generic [ref=e214]: AWS · 08.2022
    - region "$ ./scan --all projects/" [ref=e215]:
      - heading "$ ./scan --all projects/" [level=2] [ref=e216]
      - generic [ref=e217]:
        - article [ref=e218]:
          - generic [ref=e219]:
            - heading "LLM-Infrastructure Delivery" [level=3] [ref=e220]
            - generic [ref=e221]: ● FINDING
          - paragraph [ref=e222]: $ scan ./llm-infrastructure-delivery · 02.2025 – now
          - list [ref=e223]:
            - listitem [ref=e224]: Platform lead for infrastructure and application integration.
            - listitem [ref=e225]: GitOps, Kubernetes, Terraform automation on StackIT and Azure Foundry.
          - list [ref=e226]:
            - listitem [ref=e227]: Terraform
            - listitem [ref=e228]: ArgoCD
            - listitem [ref=e229]: Helm
            - listitem [ref=e230]: GitHub Actions
            - listitem [ref=e231]: Prometheus
            - listitem [ref=e232]: Trivy
            - listitem [ref=e233]: Renovate
            - listitem [ref=e234]: SonarQube
        - article [ref=e235]:
          - generic [ref=e236]:
            - heading "AI Approval System" [level=3] [ref=e237]
            - generic [ref=e238]: ● FINDING
          - paragraph [ref=e239]: $ scan ./ai-approval-system · 07.2025 – 03.2026
          - list [ref=e240]:
            - listitem [ref=e241]: Hardened Kubernetes, code-security automation and license management.
            - listitem [ref=e242]: Design contributions that won customer architecture approval.
          - list [ref=e243]:
            - listitem [ref=e244]: Kubernetes
            - listitem [ref=e245]: Terraform
            - listitem [ref=e246]: Kustomize
            - listitem [ref=e247]: Python
            - listitem [ref=e248]: StackIT
            - listitem [ref=e249]: IONOS
        - article [ref=e250]:
          - generic [ref=e251]:
            - heading "Deutsche Bahn Billing System" [level=3] [ref=e252]
            - generic [ref=e253]: ● FINDING
          - paragraph [ref=e254]: $ scan ./deutsche-bahn-billing-system · 05.2024 – 06.2025
          - list [ref=e255]:
            - listitem [ref=e256]: Multi-account AWS cost and scalability management; on-call and incident response.
            - listitem [ref=e257]: CloudFormation components held to SLAs.
          - list [ref=e258]:
            - listitem [ref=e259]: AWS
            - listitem [ref=e260]: CloudFormation
            - listitem [ref=e261]: CloudWatch
            - listitem [ref=e262]: Grafana
            - listitem [ref=e263]: ITSM
        - article [ref=e264]:
          - generic [ref=e265]:
            - heading "HMP System" [level=3] [ref=e266]
            - generic [ref=e267]: ● FINDING
          - paragraph [ref=e268]: $ scan ./hmp-system · 08.2023 – 05.2024
          - list [ref=e269]:
            - listitem [ref=e270]: "Owned architecture: Terraform, EKS, Helm, fully automated CI/CD."
            - listitem [ref=e271]: Encrypted, highly available multi-datacenter databases for GDPR.
          - list [ref=e272]:
            - listitem [ref=e273]: Kubernetes
            - listitem [ref=e274]: Istio
            - listitem [ref=e275]: Helm
            - listitem [ref=e276]: Ansible
            - listitem [ref=e277]: AWS EKS
        - article [ref=e278]:
          - generic [ref=e279]:
            - heading "Smart Manufacturing Execution System" [level=3] [ref=e280]
            - generic [ref=e281]: ● FINDING
          - paragraph [ref=e282]: $ scan ./smart-manufacturing-execution-system · 01.2025 – 10.2025
          - list [ref=e283]:
            - listitem [ref=e284]: Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.
            - listitem [ref=e285]: MQTT messaging and Python data processing.
          - list [ref=e286]:
            - listitem [ref=e287]: Next.js
            - listitem [ref=e288]: NestJS
            - listitem [ref=e289]: Vue
            - listitem [ref=e290]: Python
            - listitem [ref=e291]: Raspberry Pi
    - region "$ cat education.md" [ref=e292]:
      - heading "$ cat education.md" [level=2] [ref=e293]
      - article [ref=e294]:
        - heading "M.Sc. Computer Science · University of Hagen" [level=3] [ref=e295]
        - paragraph [ref=e296]: 2023 – 2026
        - paragraph [ref=e297]: "Thesis: LLM and RAG systems in knowledge management"
      - article [ref=e298]:
        - heading "B.Sc. Computer Science · University of Applied Sciences Darmstadt" [level=3] [ref=e299]
        - paragraph [ref=e300]: 2018 – 2021
        - paragraph [ref=e301]: "Focus: unsupervised machine learning"
      - heading "$ locale -a" [level=3] [ref=e302]
      - list [ref=e303]:
        - listitem [ref=e304]: English
        - listitem [ref=e305]: German
        - listitem [ref=e306]: Vietnamese
        - listitem [ref=e307]: French (beginner)
        - listitem [ref=e308]: Chinese (beginner)
  - contentinfo "$ ./contact.sh" [ref=e309]:
    - heading "$ ./contact.sh" [level=2] [ref=e310]
    - paragraph [ref=e311]:
      - link "Download CV (PDF)" [ref=e312] [cursor=pointer]:
        - /url: /Hieu_Le_CV.pdf
      - link "LinkedIn" [ref=e313] [cursor=pointer]:
        - /url: https://www.linkedin.com/in/hieule148/
      - link "lehieu.jo@gmail.com" [ref=e314] [cursor=pointer]:
        - /url: mailto:lehieu.jo@gmail.com
      - link "+84 8696 41612" [ref=e315] [cursor=pointer]:
        - /url: tel:+84869641612
    - paragraph [ref=e316]: "built with: vanilla TS, three.js, zero third-party requests, strict CSP"
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | const STAGES = ['Code', 'Build', 'Scan', 'Deploy', 'Run', 'Observe'];
  4  | 
  5  | test('loads cleanly, serves CV, makes no third-party requests', async ({ page }) => {
  6  |   const problems: string[] = [];
  7  |   const origins = new Set<string>();
  8  |   page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
  9  |   page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  10 |   page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`));
  11 |   page.on('request', (r) => {
  12 |     const u = new URL(r.url());
  13 |     if (u.protocol.startsWith('http')) origins.add(u.origin);
  14 |   });
  15 | 
  16 |   await page.goto('/');
  17 |   await expect(page.locator('h1')).toContainText('Hieu Le');
  18 | 
  19 |   const href = await page.locator('a[href$="Hieu_Le_CV.pdf"]').first().getAttribute('href');
  20 |   expect(href).toMatch(/Hieu_Le_CV\.pdf$/);
  21 |   const res = await page.request.get(new URL(href!, page.url()).toString());
  22 |   expect(res.status()).toBe(200);
  23 |   expect(res.headers()['content-type']).toContain('pdf');
  24 | 
  25 |   await page.waitForLoadState('networkidle');
  26 |   expect(problems).toEqual([]);
> 27 |   expect([...origins]).toEqual(['http://localhost:4173']);
     |                        ^ Error: expect(received).toEqual(expected) // deep equality
  28 | });
  29 | 
  30 | test.describe('JavaScript disabled', () => {
  31 |   test.use({ javaScriptEnabled: false });
  32 |   test('static header and CV link are present', async ({ page }) => {
  33 |     await page.goto('/');
  34 |     await expect(page.locator('h1')).toContainText('Hieu Le');
  35 |     await expect(page.locator('a[href$="Hieu_Le_CV.pdf"]').first()).toBeVisible();
  36 |   });
  37 | });
  38 | 
  39 | test('reduced motion keeps #pipeline compact', async ({ page }) => {
  40 |   await page.emulateMedia({ reducedMotion: 'reduce' });
  41 |   await page.goto('/');
  42 |   const vh = page.viewportSize()!.height;
  43 |   const h = await page.locator('#pipeline').evaluate((el) => el.getBoundingClientRect().height);
  44 |   expect(h).toBeLessThanOrEqual(vh * 3); // static list carries achieved/helps/benefit per stage; still far below the 600vh pin
  45 | });
  46 | 
  47 | test('WebGL unavailable: all stages shown, html.no-gl', async ({ page }) => {
  48 |   await page.addInitScript(() => {
  49 |     HTMLCanvasElement.prototype.getContext = () => null;
  50 |   });
  51 |   await page.goto('/');
  52 |   await expect(page.locator('html')).toHaveClass(/(^|\s)no-gl(\s|$)/);
  53 |   // Static fallback renders each stage as "STAGE n/6 · <label>" in #pipeline .stage-list.
  54 |   // Direct children only: each stage also nests its tool chips as <li>.
  55 |   const items = page.locator('#pipeline .stage-list > li');
  56 |   await expect(items).toHaveCount(STAGES.length);
  57 |   for (const [i, name] of STAGES.entries()) {
  58 |     await expect(items.nth(i)).toBeVisible();
  59 |     await expect(items.nth(i)).toContainText(name);
  60 |   }
  61 | });
  62 | 
```