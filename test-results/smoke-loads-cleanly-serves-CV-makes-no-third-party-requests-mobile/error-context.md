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
          - link "Top" [ref=e7] [cursor=pointer]:
            - /url: "#top"
        - listitem [ref=e8]:
          - link "Pipeline" [ref=e9] [cursor=pointer]:
            - /url: "#pipeline"
        - listitem [ref=e10]:
          - link "Experience" [ref=e11] [cursor=pointer]:
            - /url: "#experience"
        - listitem [ref=e12]:
          - link "AI" [ref=e13] [cursor=pointer]:
            - /url: "#ai"
        - listitem [ref=e14]:
          - link "Projects" [ref=e15] [cursor=pointer]:
            - /url: "#projects"
      - paragraph [ref=e16]:
        - link "CV" [ref=e17] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
  - main [ref=e18]:
    - generic [ref=e19]:
      - paragraph [ref=e20]: $ whoami
      - heading "Hieu Le" [level=1] [ref=e21]
      - paragraph [ref=e22]: Senior Platform Engineer · DevSecOps
      - paragraph [ref=e23]: Kubernetes, GitOps and security automation for regulated, multi-cloud platforms.
      - paragraph [ref=e25]: "pipeline: code → build → scan → deploy → run → monitoring"
      - paragraph [ref=e26]:
        - link "Download CV (PDF)" [ref=e27] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "AI workflow" [ref=e28] [cursor=pointer]:
          - /url: "#ai"
        - link "LinkedIn" [ref=e29] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hieule148/
        - link "lehieu.jo@gmail.com" [ref=e30] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
        - link "+84 8696 41612" [ref=e31] [cursor=pointer]:
          - /url: tel:+84869641612
    - region "$ ./pipeline --stages" [ref=e32]:
      - generic [ref=e33]:
        - heading "$ ./pipeline --stages" [level=2] [ref=e34]
        - list [ref=e35]:
          - listitem [ref=e36]:
            - text: STAGE 1/6 · Code
            - list [ref=e37]:
              - listitem [ref=e38]: Python
              - listitem [ref=e39]: FastAPI
              - listitem [ref=e40]: TypeScript
              - listitem [ref=e41]: Kotlin
              - listitem [ref=e42]: Spring
            - list [ref=e43]:
              - listitem [ref=e44]: "Achieved: Built Python/FastAPI services between applications and the LLM, Kotlin/Spring Boot backends and React/TypeScript frontends. Application code and the platform it runs on are designed together, not handed over."
              - listitem [ref=e45]: "Value proposition: An LLM system in production on Azure Foundry and StackIT, behind a FastAPI service layer."
          - listitem [ref=e46]:
            - text: STAGE 2/6 · Build
            - list [ref=e47]:
              - listitem [ref=e48]: Docker
              - listitem [ref=e49]: GitHub Actions
              - listitem [ref=e50]: GitLab CI
              - listitem [ref=e51]: Jenkins
            - list [ref=e52]:
              - listitem [ref=e53]: "Achieved: Automated the image lifecycle from build to provisioning in Docker and Kubernetes, with CI/CD on GitLab, Jenkins and GitHub Actions. The pipeline produces every release, so every build takes the same path."
              - listitem [ref=e54]: "Value proposition: Repeatable releases. On the Sonepar app, the Jenkins and GitLab pipelines also cut build failures."
          - listitem [ref=e55]:
            - text: STAGE 3/6 · Scan
            - list [ref=e56]:
              - listitem [ref=e57]: Trivy
              - listitem [ref=e58]: SonarQube
              - listitem [ref=e59]: Renovate
              - listitem [ref=e60]: KMS
              - listitem [ref=e61]: Secret management
            - list [ref=e62]:
              - listitem [ref=e63]: "Achieved: Put Trivy and SonarQube on every build, automated code-security and license checks, and added Renovate, KMS-backed encryption and managed secrets. Checks run on every change, not at the end, and nothing sensitive lives in git."
              - listitem [ref=e64]: "Value proposition: Vulnerable images and code stop at the gate, before they reach a cluster."
          - listitem [ref=e65]:
            - text: STAGE 4/6 · Deploy
            - list [ref=e66]:
              - listitem [ref=e67]: Terraform
              - listitem [ref=e68]: Helm
              - listitem [ref=e69]: Kustomize
              - listitem [ref=e70]: ArgoCD
              - listitem [ref=e71]: GitOps
            - list [ref=e72]:
              - listitem [ref=e73]: "Achieved: Delivered hardened Kubernetes through GitOps (ArgoCD, Helm, Kustomize), with Terraform for infrastructure on StackIT, Azure and AWS. Git is the source of truth: every change to an environment is reviewed, versioned and reproducible."
              - listitem [ref=e74]: "Value proposition: Design contributions won customer architecture approval for the AI Approval System."
          - listitem [ref=e75]:
            - text: STAGE 5/6 · Run
            - list [ref=e76]:
              - listitem [ref=e77]: Kubernetes
              - listitem [ref=e78]: Istio
              - listitem [ref=e79]: AWS EKS
              - listitem [ref=e80]: Azure
              - listitem [ref=e81]: StackIT
            - list [ref=e82]:
              - listitem [ref=e83]: "Achieved: Owned the EKS architecture (Helm, Istio) and ran cloud environments on StackIT and Azure for a German administration. Databases are encrypted, highly available across multiple datacenters and meet GDPR."
              - listitem [ref=e84]: "Value proposition: Highly available platforms across AWS, Azure and StackIT, with GDPR-compliant data."
          - listitem [ref=e85]:
            - text: STAGE 6/6 · Monitoring
            - list [ref=e86]:
              - listitem [ref=e87]: Prometheus
              - listitem [ref=e88]: Grafana
              - listitem [ref=e89]: ELK
              - listitem [ref=e90]: Promtail
            - list [ref=e91]:
              - listitem [ref=e92]: "Achieved: Ran monitoring and logging on Prometheus, Grafana and ELK, plus on-call and incident response for the Deutsche Bahn billing system. Alerts and dashboards show platform state, and on-call acts on them."
              - listitem [ref=e93]: "Value proposition: Components held to their SLAs, with AWS cost and scalability managed across several accounts."
        - generic [aria-hidden] [ref=e94]:
          - paragraph [ref=e102]: STAGE 1/6 · Code
          - paragraph [ref=e103]:
            - text: $
            - generic [ref=e104]: git push → pull request → review
          - generic [ref=e105]:
            - generic [ref=e106]:
              - term [ref=e107]: Achieved
              - definition [ref=e108]: Built Python/FastAPI services between applications and the LLM, Kotlin/Spring Boot backends and React/TypeScript frontends. Application code and the platform it runs on are designed together, not handed over.
            - generic [ref=e109]:
              - term [ref=e110]: Value proposition
              - definition [ref=e111]: An LLM system in production on Azure Foundry and StackIT, behind a FastAPI service layer.
          - text: $ ✔ ✔
          - list [ref=e112]:
            - listitem [ref=e113]: Python
            - listitem [ref=e114]: FastAPI
            - listitem [ref=e115]: TypeScript
            - listitem [ref=e116]: Kotlin
            - listitem [ref=e117]: Spring
    - region "Security runs in the pipeline, on every change" [ref=e118]:
      - generic [ref=e120]:
        - paragraph [ref=e121]: $ workload hardening
        - heading "Security runs in the pipeline, on every change" [level=2] [ref=e122]
        - list:
          - listitem: "[PASS] Trivy and SonarQube gate every build; Renovate keeps dependencies patched."
          - listitem: "[PASS] KMS-backed encryption and managed secrets: nothing sensitive lives in git."
          - listitem: "[PASS] Hardened Kubernetes delivered through GitOps (ArgoCD, Helm, Kustomize)."
          - listitem: "[PASS] GDPR-compliant, encrypted, highly available multi-datacenter databases."
    - region "$ cat experience.log" [ref=e123]:
      - heading "$ cat experience.log" [level=2] [ref=e124]
      - list [ref=e127]:
        - listitem [ref=e128]:
          - heading "Senior Platform Engineer · Capgemini SE" [level=3] [ref=e129]
          - paragraph [ref=e130]: 07.2025 – now · Düsseldorf, DE
          - list [ref=e131]:
            - listitem [ref=e132]: Hybrid backend/platform engineer on projects for a German administration.
            - listitem [ref=e133]: Run the cloud environments (StackIT, Azure Foundry) and make the architecture decisions for the LLM system.
            - listitem [ref=e134]: Build Python/FastAPI APIs between services and the LLM.
          - list [ref=e135]:
            - listitem [ref=e136]: Kubernetes
            - listitem [ref=e137]: Terraform
            - listitem [ref=e138]: Trivy
            - listitem [ref=e139]: KMS
            - listitem [ref=e140]: GitOps
            - listitem [ref=e141]: Istio
            - listitem [ref=e142]: Azure Foundry
        - listitem [ref=e143]:
          - heading "Platform Engineer · Haeger Consulting GmbH" [level=3] [ref=e144]
          - paragraph [ref=e145]: 08.2023 – 06.2025 · Bonn, DE
          - list [ref=e146]:
            - listitem [ref=e147]: AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.
            - listitem [ref=e148]: Automated image build to provisioning lifecycle in Docker and Kubernetes.
            - listitem [ref=e149]: GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.
          - list [ref=e150]:
            - listitem [ref=e151]: Terraform
            - listitem [ref=e152]: Kubernetes
            - listitem [ref=e153]: GitOps
            - listitem [ref=e154]: AWS EKS
            - listitem [ref=e155]: ECS
            - listitem [ref=e156]: IAM
        - listitem [ref=e157]:
          - heading "Cloud Engineer · Materna Information & Communications SE" [level=3] [ref=e158]
          - paragraph [ref=e159]: 11.2021 – 08.2023 · Frankfurt, DE
          - list [ref=e160]:
            - listitem [ref=e161]: CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.
            - listitem [ref=e162]: Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.
          - list [ref=e163]:
            - listitem [ref=e164]: TypeScript
            - listitem [ref=e165]: Python
            - listitem [ref=e166]: AWS
            - listitem [ref=e167]: Azure DevOps
        - listitem [ref=e168]:
          - heading "Software Engineer · Pipepredict GmbH" [level=3] [ref=e169]
          - paragraph [ref=e170]: 08.2019 – 12.2021 · Darmstadt, DE
          - list [ref=e171]:
            - listitem [ref=e172]: Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.
          - list [ref=e173]:
            - listitem [ref=e174]: React
            - listitem [ref=e175]: TypeScript
            - listitem [ref=e176]: Python
            - listitem [ref=e177]: Machine Learning
        - listitem [ref=e178]:
          - heading "$ ls certs/" [level=3] [ref=e179]
          - list [ref=e180]:
            - listitem [ref=e181]:
              - generic [ref=e182]: Certified Kubernetes Administrator
              - generic [ref=e183]: The Linux Foundation · 08.2026
            - listitem [ref=e184]:
              - generic [ref=e185]: Certified STACKIT Cloud Engineer
              - generic [ref=e186]: STACKIT · 05.2026
            - listitem [ref=e187]:
              - generic [ref=e188]: AWS Developer Associate
              - generic [ref=e189]: AWS · 08.2022
    - region "$ ./ai --workflow" [ref=e190]:
      - heading "$ ./ai --workflow" [level=2] [ref=e191]
      - generic [ref=e192]:
        - paragraph [ref=e193]: "I plan, build and verify software with Claude Code and Antigravity every day. The part I own is the harness around the model: written rules, test gates and independent review, so I can stand behind the result."
        - 'figure "$ MovieStudio, built with AI: a local-only app that turns a prompt into a video series on my own GPU. 21-second sample, sound on." [ref=e194]'
      - generic [ref=e197]:
        - generic [ref=e198]:
          - term [ref=e199]: Claude Code
          - definition [ref=e200]: Daily driver for agentic coding, refactors and reviews. Project rules, custom skills and sub-agents form the harness that encodes how I want work done.
        - generic [ref=e201]:
          - term [ref=e202]: Antigravity
          - definition [ref=e203]: Agent-first IDE that runs under the same project rules as Claude Code. I use it for scoping interviews and planning before any code is written.
        - generic [ref=e204]:
          - term [ref=e205]: Agent Factory
          - definition [ref=e206]: Multi-agent harness of architect, builder, verifier and tester. Acceptance criteria are written first and checked by live-runtime tests, so the builder never grades its own work.
        - generic [ref=e207]:
          - term [ref=e208]: Local models
          - definition [ref=e209]: Ollama coding agents (Gemma, Qwen) and a ComfyUI media stack on a local GPU, run in a sandbox with scoped file and command tools.
        - generic [ref=e210]:
          - term [ref=e211]: MCP tooling
          - definition [ref=e212]: Blender, DaVinci Resolve and 21st.dev connected to the agent harness for 3D, video and UI work.
        - generic [ref=e213]:
          - term [ref=e214]: LLMs in production
          - definition [ref=e215]: "Architectural decision-maker for an LLM platform on Azure Foundry and StackIT: FastAPI service layer, Kubernetes, GitOps. M.Sc. thesis on LLM and RAG systems."
      - heading "$ ls skills/" [level=3] [ref=e216]
      - list [ref=e217]:
        - listitem [ref=e218]: Agent harness engineering
        - listitem [ref=e219]: Claude Code skills
        - listitem [ref=e220]: Sub-agent design
        - listitem [ref=e221]: Prompt and context engineering
        - listitem [ref=e222]: Knowledge-graph context (graphify)
        - listitem [ref=e223]: Agent evals and QA gates
        - listitem [ref=e224]: impeccable
        - listitem [ref=e225]: frontend-design
        - listitem [ref=e226]: browser-qa
        - listitem [ref=e227]: webapp-testing
        - listitem [ref=e228]: ponytail
        - listitem [ref=e229]: hyperframes
        - listitem [ref=e230]: ffmpeg
        - listitem [ref=e231]: blender-mcp
        - listitem [ref=e232]: hf-cli
      - paragraph [ref=e233]: This portfolio was built with Claude Code and ships with a typecheck, a Playwright test harness, bundle-size budgets and a dependency audit.
    - region "$ ./scan --all projects/" [ref=e234]:
      - heading "$ ./scan --all projects/" [level=2] [ref=e235]
      - generic [ref=e236]:
        - article [ref=e237]:
          - generic [ref=e238]:
            - heading "LLM-Infrastructure Delivery" [level=3] [ref=e239]
            - generic [ref=e240]: ● FINDING
          - paragraph [ref=e241]: $ scan ./llm-infrastructure-delivery · 02.2025 – now
          - list [ref=e242]:
            - listitem [ref=e243]: Platform lead for infrastructure and application integration.
            - listitem [ref=e244]: Automated with GitOps, Kubernetes and Terraform on StackIT and Azure Foundry.
          - list [ref=e245]:
            - listitem [ref=e246]: Terraform
            - listitem [ref=e247]: ArgoCD
            - listitem [ref=e248]: Helm
            - listitem [ref=e249]: GitHub Actions
            - listitem [ref=e250]: Prometheus
            - listitem [ref=e251]: Trivy
            - listitem [ref=e252]: Renovate
            - listitem [ref=e253]: SonarQube
        - article [ref=e254]:
          - generic [ref=e255]:
            - heading "AI Approval System" [level=3] [ref=e256]
            - generic [ref=e257]: ● FINDING
          - paragraph [ref=e258]: $ scan ./ai-approval-system · 07.2025 – 03.2026
          - list [ref=e259]:
            - listitem [ref=e260]: Hardened Kubernetes, code-security automation and license management.
            - listitem [ref=e261]: Design contributions that won customer architecture approval.
          - list [ref=e262]:
            - listitem [ref=e263]: Kubernetes
            - listitem [ref=e264]: Terraform
            - listitem [ref=e265]: Kustomize
            - listitem [ref=e266]: Python
            - listitem [ref=e267]: StackIT
            - listitem [ref=e268]: IONOS
        - article [ref=e269]:
          - generic [ref=e270]:
            - heading "Deutsche Bahn Billing System" [level=3] [ref=e271]
            - generic [ref=e272]: ● FINDING
          - paragraph [ref=e273]: $ scan ./deutsche-bahn-billing-system · 05.2024 – 06.2025
          - list [ref=e274]:
            - listitem [ref=e275]: Managed cost and scalability across several AWS accounts; on-call and incident response.
            - listitem [ref=e276]: CloudFormation components held to SLAs.
          - list [ref=e277]:
            - listitem [ref=e278]: AWS
            - listitem [ref=e279]: CloudFormation
            - listitem [ref=e280]: CloudWatch
            - listitem [ref=e281]: Grafana
            - listitem [ref=e282]: ITSM
        - article [ref=e283]:
          - generic [ref=e284]:
            - heading "HMP System" [level=3] [ref=e285]
            - generic [ref=e286]: ● FINDING
          - paragraph [ref=e287]: $ scan ./hmp-system · 08.2023 – 05.2024
          - list [ref=e288]:
            - listitem [ref=e289]: "Owned the architecture: Terraform, EKS, Helm and a fully automated CI/CD pipeline."
            - listitem [ref=e290]: Encrypted, highly available multi-datacenter databases for GDPR.
          - list [ref=e291]:
            - listitem [ref=e292]: Kubernetes
            - listitem [ref=e293]: Istio
            - listitem [ref=e294]: Helm
            - listitem [ref=e295]: Ansible
            - listitem [ref=e296]: AWS EKS
        - article [ref=e297]:
          - generic [ref=e298]:
            - heading "Smart Manufacturing Execution System" [level=3] [ref=e299]
            - generic [ref=e300]: ● FINDING
          - paragraph [ref=e301]: $ scan ./smart-manufacturing-execution-system · 01.2025 – 10.2025
          - list [ref=e302]:
            - listitem [ref=e303]: Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.
            - listitem [ref=e304]: MQTT messaging and Python data processing.
          - list [ref=e305]:
            - listitem [ref=e306]: Next.js
            - listitem [ref=e307]: NestJS
            - listitem [ref=e308]: Vue
            - listitem [ref=e309]: Python
            - listitem [ref=e310]: Raspberry Pi
        - article [ref=e311]:
          - generic [ref=e312]:
            - heading "Sonepar E-commerce Mobile App" [level=3] [ref=e313]
            - generic [ref=e314]: ● FINDING
          - paragraph [ref=e315]: $ scan ./sonepar-e-commerce-mobile-app · 2021 – 2023
          - list [ref=e316]:
            - listitem [ref=e317]: "Led the POC phase: validated feasibility and set the roadmap with stakeholders."
            - listitem [ref=e318]: "Owned DevOps: CI/CD on Docker, GitLab and Jenkins, plus SonarQube and Dependency-Track for code quality and vulnerability monitoring. Releases became repeatable, with fewer build failures."
          - list [ref=e319]:
            - listitem [ref=e320]: React Native
            - listitem [ref=e321]: TypeScript
            - listitem [ref=e322]: Jenkins
            - listitem [ref=e323]: AWS
            - listitem [ref=e324]: Android
            - listitem [ref=e325]: SonarQube
            - listitem [ref=e326]: Dependency-Track
    - region "$ cat education.md" [ref=e327]:
      - heading "$ cat education.md" [level=2] [ref=e328]
      - article [ref=e329]:
        - heading "M.Sc. Computer Science · University of Hagen" [level=3] [ref=e330]
        - paragraph [ref=e331]: 2023 – 2026
        - paragraph [ref=e332]: "Thesis: LLM and RAG systems in knowledge management"
      - article [ref=e333]:
        - heading "B.Sc. Computer Science · University of Applied Sciences Darmstadt" [level=3] [ref=e334]
        - paragraph [ref=e335]: 2018 – 2021
        - paragraph [ref=e336]: "Focus: unsupervised machine learning"
      - heading "$ locale -a" [level=3] [ref=e337]
      - list [ref=e338]:
        - listitem [ref=e339]: English
        - listitem [ref=e340]: German
        - listitem [ref=e341]: Vietnamese
        - listitem [ref=e342]: French (beginner)
        - listitem [ref=e343]: Chinese (beginner)
  - contentinfo "$ ./contact.sh" [ref=e344]:
    - heading "$ ./contact.sh" [level=2] [ref=e345]
    - paragraph [ref=e346]:
      - link "Download CV (PDF)" [ref=e347] [cursor=pointer]:
        - /url: /Hieu_Le_CV.pdf
      - link "LinkedIn" [ref=e348] [cursor=pointer]:
        - /url: https://www.linkedin.com/in/hieule148/
      - link "lehieu.jo@gmail.com" [ref=e349] [cursor=pointer]:
        - /url: mailto:lehieu.jo@gmail.com
      - link "+84 8696 41612" [ref=e350] [cursor=pointer]:
        - /url: tel:+84869641612
    - paragraph [ref=e351]: "built with: qwen4:35B with claude harness, zero coding like a \"cave-man\", three.js, strict CSP and a lot of passions"
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | const STAGES = ['Code', 'Build', 'Scan', 'Deploy', 'Run', 'Monitoring'];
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