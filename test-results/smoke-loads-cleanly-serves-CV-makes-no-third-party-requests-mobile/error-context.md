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
      - paragraph [ref=e12]:
        - link "CV" [ref=e13] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "Email" [ref=e14] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
  - main [ref=e15]:
    - generic [ref=e16]:
      - paragraph [ref=e17]: $ whoami
      - heading "Hieu Le" [level=1] [ref=e18]
      - paragraph [ref=e19]: Senior Platform Engineer · DevSecOps
      - paragraph [ref=e20]: Kubernetes, GitOps and security automation for regulated, multi-cloud platforms.
      - paragraph [ref=e22]: "pipeline: code → build → scan → deploy → run → observe"
      - paragraph [ref=e23]:
        - link "Download CV (PDF)" [ref=e24] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "AI workflow" [ref=e25] [cursor=pointer]:
          - /url: "#ai"
        - link "LinkedIn" [ref=e26] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hieule148/
        - link "lehieu.jo@gmail.com" [ref=e27] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
        - link "+84 8696 41612" [ref=e28] [cursor=pointer]:
          - /url: tel:+84869641612
    - region "$ ./ai --workflow" [ref=e29]:
      - heading "$ ./ai --workflow" [level=2] [ref=e30]
      - paragraph [ref=e31]: "Claude Code and Antigravity are part of how I plan, build and verify software every day. I engineer the harness around the model: written rules, test gates and independent review keep the result something I can stand behind."
      - generic [ref=e32]:
        - generic [ref=e33]:
          - term [ref=e34]: Claude Code
          - definition [ref=e35]: Daily driver for agentic coding, refactors and reviews. Project rules, custom skills and sub-agents form the harness that encodes how I want work done.
        - generic [ref=e36]:
          - term [ref=e37]: Antigravity
          - definition [ref=e38]: Agent-first IDE run alongside Claude Code inside the same harness of project rules; used for scoping interviews and planning before code is written.
        - generic [ref=e39]:
          - term [ref=e40]: Agent Factory
          - definition [ref=e41]: Multi-agent harness of architect, builder, verifier and tester. Work is gated by written acceptance criteria and live-runtime tests, not by the builder grading itself.
        - generic [ref=e42]:
          - term [ref=e43]: Local models
          - definition [ref=e44]: Ollama coding agents (Gemma, Qwen) and a ComfyUI media stack on a local GPU, wrapped in a sandboxed harness of scoped file and command tools.
        - generic [ref=e45]:
          - term [ref=e46]: MCP tooling
          - definition [ref=e47]: Blender, DaVinci Resolve and 21st.dev wired into the agent harness for 3D, video and UI work.
        - generic [ref=e48]:
          - term [ref=e49]: LLMs in production
          - definition [ref=e50]: "Architectural decision-maker for an LLM platform on Azure Foundry and StackIT: FastAPI service layer, Kubernetes, GitOps. M.Sc. thesis on LLM and RAG systems."
      - heading "$ ls skills/" [level=3] [ref=e51]
      - list [ref=e52]:
        - listitem [ref=e53]: Agent harness engineering
        - listitem [ref=e54]: Claude Code skills
        - listitem [ref=e55]: Sub-agent design
        - listitem [ref=e56]: Prompt and context engineering
        - listitem [ref=e57]: Knowledge-graph context (graphify)
        - listitem [ref=e58]: Agent evals and QA gates
        - listitem [ref=e59]: impeccable
        - listitem [ref=e60]: frontend-design
        - listitem [ref=e61]: browser-qa
        - listitem [ref=e62]: webapp-testing
        - listitem [ref=e63]: ponytail
        - listitem [ref=e64]: hyperframes
        - listitem [ref=e65]: ffmpeg
        - listitem [ref=e66]: blender-mcp
        - listitem [ref=e67]: hf-cli
      - paragraph [ref=e68]: This portfolio was built with Claude Code and ships with a typecheck, a Playwright test harness, bundle-size budgets and a dependency audit.
    - region "$ ./pipeline --stages" [ref=e69]:
      - generic [ref=e70]:
        - heading "$ ./pipeline --stages" [level=2] [ref=e71]
        - list [ref=e72]:
          - listitem [ref=e73]:
            - text: STAGE 1/6 · Code
            - list [ref=e74]:
              - listitem [ref=e75]: Python
              - listitem [ref=e76]: FastAPI
              - listitem [ref=e77]: TypeScript
              - listitem [ref=e78]: Kotlin
              - listitem [ref=e79]: Spring
            - list [ref=e80]:
              - listitem [ref=e81]: "Achieved: Built Python/FastAPI services between applications and the LLM, plus Kotlin/Spring Boot backends and React/TypeScript frontends."
              - listitem [ref=e82]: "Helps: A hybrid backend and platform engineer: application code and the platform it runs on are designed together, not handed over."
              - listitem [ref=e83]: "Benefit: An LLM platform in production on Azure Foundry and StackIT, reachable through a clean service layer."
          - listitem [ref=e84]:
            - text: STAGE 2/6 · Build
            - list [ref=e85]:
              - listitem [ref=e86]: Docker
              - listitem [ref=e87]: GitHub Actions
              - listitem [ref=e88]: GitLab CI
              - listitem [ref=e89]: Jenkins
            - list [ref=e90]:
              - listitem [ref=e91]: "Achieved: Automated the whole image lifecycle, from build to provisioning, in Docker and Kubernetes, with CI/CD on GitLab, Jenkins and GitHub Actions."
              - listitem [ref=e92]: "Helps: Releases are produced by the pipeline, not by hand, so every build follows the same path."
              - listitem [ref=e93]: "Benefit: Fully automated, repeatable delivery that feeds straight into scanning and deployment."
          - listitem [ref=e94]:
            - text: STAGE 3/6 · Scan
            - list [ref=e95]:
              - listitem [ref=e96]: Trivy
              - listitem [ref=e97]: SonarQube
              - listitem [ref=e98]: Renovate
              - listitem [ref=e99]: KMS
              - listitem [ref=e100]: Secret management
            - list [ref=e101]:
              - listitem [ref=e102]: "Achieved: Put Trivy and SonarQube on every build, automated code-security and license checks, and added Renovate, KMS-backed encryption and managed secrets."
              - listitem [ref=e103]: "Helps: Security runs on every change instead of at the end, and nothing sensitive lives in git."
              - listitem [ref=e104]: "Benefit: Vulnerable images and code are stopped at the gate, before anything reaches a cluster."
          - listitem [ref=e105]:
            - text: STAGE 4/6 · Deploy
            - list [ref=e106]:
              - listitem [ref=e107]: Terraform
              - listitem [ref=e108]: Helm
              - listitem [ref=e109]: Kustomize
              - listitem [ref=e110]: ArgoCD
              - listitem [ref=e111]: GitOps
            - list [ref=e112]:
              - listitem [ref=e113]: "Achieved: Delivered hardened Kubernetes through GitOps (ArgoCD, Helm, Kustomize), with Terraform for infrastructure on StackIT, Azure and AWS."
              - listitem [ref=e114]: "Helps: Git is the source of truth: every change to an environment is reviewed, versioned and reproducible."
              - listitem [ref=e115]: "Benefit: Design contributions won customer architecture approval for the AI Approval System."
          - listitem [ref=e116]:
            - text: STAGE 5/6 · Run
            - list [ref=e117]:
              - listitem [ref=e118]: Kubernetes
              - listitem [ref=e119]: Istio
              - listitem [ref=e120]: AWS EKS
              - listitem [ref=e121]: Azure
              - listitem [ref=e122]: StackIT
            - list [ref=e123]:
              - listitem [ref=e124]: "Achieved: Owned the architecture on EKS with Helm and Istio, and ran cloud environments on StackIT and Azure for a German administration."
              - listitem [ref=e125]: "Helps: Regulated workloads run on encrypted, highly available multi-datacenter databases that meet GDPR."
              - listitem [ref=e126]: "Benefit: Platforms that stay available and compliant across multiple clouds."
          - listitem [ref=e127]:
            - text: STAGE 6/6 · Observe
            - list [ref=e128]:
              - listitem [ref=e129]: Prometheus
              - listitem [ref=e130]: Grafana
              - listitem [ref=e131]: ELK
              - listitem [ref=e132]: Promtail
            - list [ref=e133]:
              - listitem [ref=e134]: "Achieved: Ran monitoring and logging with Prometheus, Grafana and ELK, plus on-call and incident response for the Deutsche Bahn billing system."
              - listitem [ref=e135]: "Helps: Alerts and dashboards show the state of the platform, and on-call has what it needs to respond."
              - listitem [ref=e136]: "Benefit: Components held to their SLAs, with multi-account AWS cost and scalability kept under control."
        - generic [aria-hidden] [ref=e137]:
          - paragraph [ref=e145]: STAGE 1/6 · Code
          - paragraph [ref=e146]:
            - text: $
            - generic [ref=e147]: git push → pull request → review
          - generic [ref=e148]:
            - generic [ref=e149]:
              - term [ref=e150]: Helps
              - definition [ref=e151]: "A hybrid backend and platform engineer: application code and the platform it runs on are designed together, not handed over."
            - generic [ref=e152]:
              - term [ref=e153]: Benefit
              - definition [ref=e154]: An LLM platform in production on Azure Foundry and StackIT, reachable through a clean service layer.
          - text: $ ✔ ✔
          - list [ref=e155]:
            - listitem [ref=e156]: Python
            - listitem [ref=e157]: FastAPI
            - listitem [ref=e158]: TypeScript
            - listitem [ref=e159]: Kotlin
            - listitem [ref=e160]: Spring
    - region "Security is a pipeline stage, not an afterthought" [ref=e161]:
      - generic [ref=e163]:
        - paragraph [ref=e164]: $ trivy fs . && kubectl hardening
        - heading "Security is a pipeline stage, not an afterthought" [level=2] [ref=e165]
        - list:
          - listitem: "[PASS] Trivy and SonarQube gate every build; Renovate keeps dependencies patched."
          - listitem: "[PASS] KMS-backed encryption and managed secrets: nothing sensitive lives in git."
          - listitem: "[PASS] Hardened Kubernetes delivered through GitOps (ArgoCD, Helm, Kustomize)."
          - listitem: "[PASS] GDPR-compliant, encrypted, highly available multi-datacenter databases."
    - region "$ cat experience.log" [ref=e166]:
      - heading "$ cat experience.log" [level=2] [ref=e167]
      - list [ref=e170]:
        - listitem [ref=e171]:
          - heading "Senior Platform Engineer · Capgemini SE" [level=3] [ref=e172]
          - paragraph [ref=e173]: 07.2025 – now · Düsseldorf, DE
          - list [ref=e174]:
            - listitem [ref=e175]: Hybrid backend/platform engineer on projects for a German administration.
            - listitem [ref=e176]: Run cloud environments (StackIT, Azure Foundry); architectural decision-maker for the LLM system.
            - listitem [ref=e177]: Build Python/FastAPI APIs between services and the LLM.
          - list [ref=e178]:
            - listitem [ref=e179]: Kubernetes
            - listitem [ref=e180]: Terraform
            - listitem [ref=e181]: Trivy
            - listitem [ref=e182]: KMS
            - listitem [ref=e183]: GitOps
            - listitem [ref=e184]: Istio
            - listitem [ref=e185]: Azure Foundry
        - listitem [ref=e186]:
          - heading "Platform Engineer · Haeger Consulting GmbH" [level=3] [ref=e187]
          - paragraph [ref=e188]: 08.2023 – 06.2025 · Bonn, DE
          - list [ref=e189]:
            - listitem [ref=e190]: AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.
            - listitem [ref=e191]: Automated image build to provisioning lifecycle in Docker and Kubernetes.
            - listitem [ref=e192]: GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.
          - list [ref=e193]:
            - listitem [ref=e194]: Terraform
            - listitem [ref=e195]: Kubernetes
            - listitem [ref=e196]: GitOps
            - listitem [ref=e197]: AWS EKS
            - listitem [ref=e198]: ECS
            - listitem [ref=e199]: IAM
        - listitem [ref=e200]:
          - heading "Cloud Engineer · Materna Information & Communications SE" [level=3] [ref=e201]
          - paragraph [ref=e202]: 11.2021 – 08.2023 · Frankfurt, DE
          - list [ref=e203]:
            - listitem [ref=e204]: CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.
            - listitem [ref=e205]: Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.
          - list [ref=e206]:
            - listitem [ref=e207]: TypeScript
            - listitem [ref=e208]: Python
            - listitem [ref=e209]: AWS
            - listitem [ref=e210]: Azure DevOps
        - listitem [ref=e211]:
          - heading "Software Engineer · Pipepredict GmbH" [level=3] [ref=e212]
          - paragraph [ref=e213]: 08.2019 – 12.2021 · Darmstadt, DE
          - list [ref=e214]:
            - listitem [ref=e215]: Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.
          - list [ref=e216]:
            - listitem [ref=e217]: React
            - listitem [ref=e218]: TypeScript
            - listitem [ref=e219]: Python
            - listitem [ref=e220]: Machine Learning
        - listitem [ref=e221]:
          - heading "$ ls certs/" [level=3] [ref=e222]
          - list [ref=e223]:
            - listitem [ref=e224]:
              - generic [ref=e225]: Certified Kubernetes Administrator
              - generic [ref=e226]: The Linux Foundation · 08.2026
            - listitem [ref=e227]:
              - generic [ref=e228]: Certified STACKIT Cloud Engineer
              - generic [ref=e229]: STACKIT · 05.2026
            - listitem [ref=e230]:
              - generic [ref=e231]: AWS Developer Associate
              - generic [ref=e232]: AWS · 08.2022
    - region "$ ./scan --all projects/" [ref=e233]:
      - heading "$ ./scan --all projects/" [level=2] [ref=e234]
      - generic [ref=e235]:
        - article [ref=e236]:
          - generic [ref=e237]:
            - heading "LLM-Infrastructure Delivery" [level=3] [ref=e238]
            - generic [ref=e239]: ● FINDING
          - paragraph [ref=e240]: $ scan ./llm-infrastructure-delivery · 02.2025 – now
          - list [ref=e241]:
            - listitem [ref=e242]: Platform lead for infrastructure and application integration.
            - listitem [ref=e243]: GitOps, Kubernetes, Terraform automation on StackIT and Azure Foundry.
          - list [ref=e244]:
            - listitem [ref=e245]: Terraform
            - listitem [ref=e246]: ArgoCD
            - listitem [ref=e247]: Helm
            - listitem [ref=e248]: GitHub Actions
            - listitem [ref=e249]: Prometheus
            - listitem [ref=e250]: Trivy
            - listitem [ref=e251]: Renovate
            - listitem [ref=e252]: SonarQube
        - article [ref=e253]:
          - generic [ref=e254]:
            - heading "AI Approval System" [level=3] [ref=e255]
            - generic [ref=e256]: ● FINDING
          - paragraph [ref=e257]: $ scan ./ai-approval-system · 07.2025 – 03.2026
          - list [ref=e258]:
            - listitem [ref=e259]: Hardened Kubernetes, code-security automation and license management.
            - listitem [ref=e260]: Design contributions that won customer architecture approval.
          - list [ref=e261]:
            - listitem [ref=e262]: Kubernetes
            - listitem [ref=e263]: Terraform
            - listitem [ref=e264]: Kustomize
            - listitem [ref=e265]: Python
            - listitem [ref=e266]: StackIT
            - listitem [ref=e267]: IONOS
        - article [ref=e268]:
          - generic [ref=e269]:
            - heading "Deutsche Bahn Billing System" [level=3] [ref=e270]
            - generic [ref=e271]: ● FINDING
          - paragraph [ref=e272]: $ scan ./deutsche-bahn-billing-system · 05.2024 – 06.2025
          - list [ref=e273]:
            - listitem [ref=e274]: Multi-account AWS cost and scalability management; on-call and incident response.
            - listitem [ref=e275]: CloudFormation components held to SLAs.
          - list [ref=e276]:
            - listitem [ref=e277]: AWS
            - listitem [ref=e278]: CloudFormation
            - listitem [ref=e279]: CloudWatch
            - listitem [ref=e280]: Grafana
            - listitem [ref=e281]: ITSM
        - article [ref=e282]:
          - generic [ref=e283]:
            - heading "HMP System" [level=3] [ref=e284]
            - generic [ref=e285]: ● FINDING
          - paragraph [ref=e286]: $ scan ./hmp-system · 08.2023 – 05.2024
          - list [ref=e287]:
            - listitem [ref=e288]: "Owned architecture: Terraform, EKS, Helm, fully automated CI/CD."
            - listitem [ref=e289]: Encrypted, highly available multi-datacenter databases for GDPR.
          - list [ref=e290]:
            - listitem [ref=e291]: Kubernetes
            - listitem [ref=e292]: Istio
            - listitem [ref=e293]: Helm
            - listitem [ref=e294]: Ansible
            - listitem [ref=e295]: AWS EKS
        - article [ref=e296]:
          - generic [ref=e297]:
            - heading "Smart Manufacturing Execution System" [level=3] [ref=e298]
            - generic [ref=e299]: ● FINDING
          - paragraph [ref=e300]: $ scan ./smart-manufacturing-execution-system · 01.2025 – 10.2025
          - list [ref=e301]:
            - listitem [ref=e302]: Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.
            - listitem [ref=e303]: MQTT messaging and Python data processing.
          - list [ref=e304]:
            - listitem [ref=e305]: Next.js
            - listitem [ref=e306]: NestJS
            - listitem [ref=e307]: Vue
            - listitem [ref=e308]: Python
            - listitem [ref=e309]: Raspberry Pi
    - region "$ cat education.md" [ref=e310]:
      - heading "$ cat education.md" [level=2] [ref=e311]
      - article [ref=e312]:
        - heading "M.Sc. Computer Science · University of Hagen" [level=3] [ref=e313]
        - paragraph [ref=e314]: 2023 – 2026
        - paragraph [ref=e315]: "Thesis: LLM and RAG systems in knowledge management"
      - article [ref=e316]:
        - heading "B.Sc. Computer Science · University of Applied Sciences Darmstadt" [level=3] [ref=e317]
        - paragraph [ref=e318]: 2018 – 2021
        - paragraph [ref=e319]: "Focus: unsupervised machine learning"
      - heading "$ locale -a" [level=3] [ref=e320]
      - list [ref=e321]:
        - listitem [ref=e322]: English
        - listitem [ref=e323]: German
        - listitem [ref=e324]: Vietnamese
        - listitem [ref=e325]: French (beginner)
        - listitem [ref=e326]: Chinese (beginner)
  - contentinfo "$ ./contact.sh" [ref=e327]:
    - heading "$ ./contact.sh" [level=2] [ref=e328]
    - paragraph [ref=e329]:
      - link "Download CV (PDF)" [ref=e330] [cursor=pointer]:
        - /url: /Hieu_Le_CV.pdf
      - link "LinkedIn" [ref=e331] [cursor=pointer]:
        - /url: https://www.linkedin.com/in/hieule148/
      - link "lehieu.jo@gmail.com" [ref=e332] [cursor=pointer]:
        - /url: mailto:lehieu.jo@gmail.com
      - link "+84 8696 41612" [ref=e333] [cursor=pointer]:
        - /url: tel:+84869641612
    - paragraph [ref=e334]: "built with: vanilla TS, three.js, zero third-party requests, strict CSP"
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