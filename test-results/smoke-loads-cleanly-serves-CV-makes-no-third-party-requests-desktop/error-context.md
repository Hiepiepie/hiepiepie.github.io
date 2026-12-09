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
        - listitem [ref=e16]:
          - link "Contact" [ref=e17] [cursor=pointer]:
            - /url: "#contact"
      - paragraph [ref=e18]:
        - link "CV" [ref=e19] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "Email" [ref=e20] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
  - main [ref=e21]:
    - generic [ref=e22]:
      - paragraph [ref=e23]: $ whoami
      - heading "Hieu Le" [level=1] [ref=e24]
      - paragraph [ref=e25]: Senior Platform Engineer · DevSecOps
      - paragraph [ref=e26]: Kubernetes, GitOps and security automation for regulated, multi-cloud platforms.
      - paragraph [ref=e28]: "pipeline: code → build → scan → deploy → run → monitoring"
      - paragraph [ref=e29]:
        - link "Download CV (PDF)" [ref=e30] [cursor=pointer]:
          - /url: /Hieu_Le_CV.pdf
        - link "AI workflow" [ref=e31] [cursor=pointer]:
          - /url: "#ai"
        - link "LinkedIn" [ref=e32] [cursor=pointer]:
          - /url: https://www.linkedin.com/in/hieule148/
        - link "lehieu.jo@gmail.com" [ref=e33] [cursor=pointer]:
          - /url: mailto:lehieu.jo@gmail.com
        - link "+84 8696 41612" [ref=e34] [cursor=pointer]:
          - /url: tel:+84869641612
    - region "$ ./pipeline --stages" [ref=e35]:
      - generic [ref=e36]:
        - heading "$ ./pipeline --stages" [level=2] [ref=e37]
        - list [ref=e38]:
          - listitem [ref=e39]:
            - text: STAGE 1/6 · Code
            - list:
              - listitem [ref=e40]: Python
              - listitem [ref=e41]: FastAPI
              - listitem [ref=e42]: TypeScript
              - listitem [ref=e43]: Kotlin
              - listitem [ref=e44]: Spring
            - list [ref=e45]:
              - listitem: "Achieved: Built Python/FastAPI services between applications and the LLM, Kotlin/Spring Boot backends and React/TypeScript frontends. Application code and the platform it runs on are designed together, not handed over."
              - listitem: "Value proposition: An LLM system in production on Azure Foundry and StackIT, behind a FastAPI service layer."
          - listitem [ref=e46]:
            - text: STAGE 2/6 · Build
            - list:
              - listitem [ref=e47]: Docker
              - listitem [ref=e48]: GitHub Actions
              - listitem [ref=e49]: GitLab CI
              - listitem [ref=e50]: Jenkins
            - list [ref=e51]:
              - listitem: "Achieved: Automated the image lifecycle from build to provisioning in Docker and Kubernetes, with CI/CD on GitLab, Jenkins and GitHub Actions. The pipeline produces every release, so every build takes the same path."
              - listitem: "Value proposition: Repeatable releases. On the Sonepar app, the Jenkins and GitLab pipelines also cut build failures."
          - listitem [ref=e52]:
            - text: STAGE 3/6 · Scan
            - list:
              - listitem [ref=e53]: Trivy
              - listitem [ref=e54]: SonarQube
              - listitem [ref=e55]: Renovate
              - listitem [ref=e56]: KMS
              - listitem [ref=e57]: Secret management
            - list [ref=e58]:
              - listitem: "Achieved: Put Trivy and SonarQube on every build, automated code-security and license checks, and added Renovate, KMS-backed encryption and managed secrets. Checks run on every change, not at the end, and nothing sensitive lives in git."
              - listitem: "Value proposition: Vulnerable images and code stop at the gate, before they reach a cluster."
          - listitem [ref=e59]:
            - text: STAGE 4/6 · Deploy
            - list:
              - listitem [ref=e60]: Terraform
              - listitem [ref=e61]: Helm
              - listitem [ref=e62]: Kustomize
              - listitem [ref=e63]: ArgoCD
              - listitem [ref=e64]: GitOps
            - list [ref=e65]:
              - listitem: "Achieved: Delivered hardened Kubernetes through GitOps (ArgoCD, Helm, Kustomize), with Terraform for infrastructure on StackIT, Azure and AWS. Git is the source of truth: every change to an environment is reviewed, versioned and reproducible."
              - listitem: "Value proposition: Design contributions won customer architecture approval for the AI Approval System."
          - listitem [ref=e66]:
            - text: STAGE 5/6 · Run
            - list:
              - listitem [ref=e67]: Kubernetes
              - listitem [ref=e68]: Istio
              - listitem [ref=e69]: AWS EKS
              - listitem [ref=e70]: Azure
              - listitem [ref=e71]: StackIT
            - list [ref=e72]:
              - listitem: "Achieved: Owned the EKS architecture (Helm, Istio) and ran cloud environments on StackIT and Azure for a German administration. Databases are encrypted, highly available across multiple datacenters and meet GDPR."
              - listitem: "Value proposition: Highly available platforms across AWS, Azure and StackIT, with GDPR-compliant data."
          - listitem [ref=e73]:
            - text: STAGE 6/6 · Monitoring
            - list:
              - listitem [ref=e74]: Prometheus
              - listitem [ref=e75]: Grafana
              - listitem [ref=e76]: ELK
              - listitem [ref=e77]: Promtail
            - list [ref=e78]:
              - listitem: "Achieved: Ran monitoring and logging on Prometheus, Grafana and ELK, plus on-call and incident response for the Deutsche Bahn billing system. Alerts and dashboards show platform state, and on-call acts on them."
              - listitem: "Value proposition: Components held to their SLAs, with AWS cost and scalability managed across several accounts."
        - generic [aria-hidden] [ref=e79]:
          - paragraph [ref=e87]: STAGE 1/6 · Code
          - paragraph [ref=e88]:
            - text: $
            - generic [ref=e89]: git push → pull request → review
          - generic [ref=e90]:
            - generic [ref=e91]:
              - term [ref=e92]: Achieved
              - definition [ref=e93]: Built Python/FastAPI services between applications and the LLM, Kotlin/Spring Boot backends and React/TypeScript frontends. Application code and the platform it runs on are designed together, not handed over.
            - generic [ref=e94]:
              - term [ref=e95]: Value proposition
              - definition [ref=e96]: An LLM system in production on Azure Foundry and StackIT, behind a FastAPI service layer.
          - text: $ ✔ ✔
          - list [ref=e97]:
            - listitem [ref=e98]: Python
            - listitem [ref=e99]: FastAPI
            - listitem [ref=e100]: TypeScript
            - listitem [ref=e101]: Kotlin
            - listitem [ref=e102]: Spring
    - region "Security runs in the pipeline, on every change" [ref=e103]:
      - generic [ref=e104]:
        - generic [ref=e105]:
          - paragraph [ref=e106]: $ workload hardening
          - heading "Security runs in the pipeline, on every change" [level=2] [ref=e107]
          - list:
            - listitem: "[PASS] Trivy and SonarQube gate every build; Renovate keeps dependencies patched."
            - listitem: "[PASS] KMS-backed encryption and managed secrets: nothing sensitive lives in git."
            - listitem: "[PASS] Hardened Kubernetes delivered through GitOps (ArgoCD, Helm, Kustomize)."
            - listitem: "[PASS] GDPR-compliant, encrypted, highly available multi-datacenter databases."
        - paragraph [aria-hidden] [ref=e108]: move the cursor over the shield · click to send a pulse
    - region "$ cat experience.log" [ref=e109]:
      - heading "$ cat experience.log" [level=2] [ref=e110]
      - list [ref=e113]:
        - listitem [ref=e114]:
          - heading "Senior Platform Engineer · Capgemini SE" [level=3] [ref=e115]
          - paragraph [ref=e116]: 07.2025 – now · Düsseldorf, DE
          - list [ref=e117]:
            - listitem [ref=e118]: Hybrid backend/platform engineer on projects for a German administration.
            - listitem [ref=e119]: Run the cloud environments (StackIT, Azure Foundry) and make the architecture decisions for the LLM system.
            - listitem [ref=e120]: Build Python/FastAPI APIs between services and the LLM.
          - list [ref=e121]:
            - listitem [ref=e122]: Kubernetes
            - listitem [ref=e123]: Terraform
            - listitem [ref=e124]: Trivy
            - listitem [ref=e125]: KMS
            - listitem [ref=e126]: GitOps
            - listitem [ref=e127]: Istio
            - listitem [ref=e128]: Azure Foundry
        - listitem [ref=e129]:
          - heading "Platform Engineer · Haeger Consulting GmbH" [level=3] [ref=e130]
          - paragraph [ref=e131]: 08.2023 – 06.2025 · Bonn, DE
          - list [ref=e132]:
            - listitem [ref=e133]: AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.
            - listitem [ref=e134]: Automated image build to provisioning lifecycle in Docker and Kubernetes.
            - listitem [ref=e135]: GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.
          - list [ref=e136]:
            - listitem [ref=e137]: Terraform
            - listitem [ref=e138]: Kubernetes
            - listitem [ref=e139]: GitOps
            - listitem [ref=e140]: AWS EKS
            - listitem [ref=e141]: ECS
            - listitem [ref=e142]: IAM
        - listitem [ref=e143]:
          - heading "Cloud Engineer · Materna Information & Communications SE" [level=3] [ref=e144]
          - paragraph [ref=e145]: 11.2021 – 08.2023 · Frankfurt, DE
          - list [ref=e146]:
            - listitem [ref=e147]: CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.
            - listitem [ref=e148]: Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.
          - list [ref=e149]:
            - listitem [ref=e150]: TypeScript
            - listitem [ref=e151]: Python
            - listitem [ref=e152]: AWS
            - listitem [ref=e153]: Azure DevOps
        - listitem [ref=e154]:
          - heading "Software Engineer · Pipepredict GmbH" [level=3] [ref=e155]
          - paragraph [ref=e156]: 08.2019 – 12.2021 · Darmstadt, DE
          - list [ref=e157]:
            - listitem [ref=e158]: Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.
          - list [ref=e159]:
            - listitem [ref=e160]: React
            - listitem [ref=e161]: TypeScript
            - listitem [ref=e162]: Python
            - listitem [ref=e163]: Machine Learning
        - listitem [ref=e164]:
          - heading "$ ls certs/" [level=3] [ref=e165]
          - list [ref=e166]:
            - listitem [ref=e167]:
              - generic [ref=e168]: Certified Kubernetes Administrator
              - generic [ref=e169]: The Linux Foundation · 08.2026
            - listitem [ref=e170]:
              - generic [ref=e171]: Certified STACKIT Cloud Engineer
              - generic [ref=e172]: STACKIT · 05.2026
            - listitem [ref=e173]:
              - generic [ref=e174]: AWS Developer Associate
              - generic [ref=e175]: AWS · 08.2022
    - region "$ ./ai --workflow" [ref=e176]:
      - heading "$ ./ai --workflow" [level=2] [ref=e177]
      - generic [ref=e178]:
        - paragraph [ref=e179]: "I plan, build and verify software with Claude Code and Antigravity every day. The part I own is the harness around the model: written rules, test gates and independent review, so I can stand behind the result."
        - 'figure "$ MovieStudio, built with AI: a local-only app that turns a prompt into a video series on my own GPU. 21-second sample, sound on." [ref=e180]'
      - generic [ref=e183]:
        - generic [ref=e184]:
          - term [ref=e185]: Claude Code
          - definition [ref=e186]: Daily driver for agentic coding, refactors and reviews. Project rules, custom skills and sub-agents form the harness that encodes how I want work done.
        - generic [ref=e187]:
          - term [ref=e188]: Antigravity
          - definition [ref=e189]: Agent-first IDE that runs under the same project rules as Claude Code. I use it for scoping interviews and planning before any code is written.
        - generic [ref=e190]:
          - term [ref=e191]: Agent Factory
          - definition [ref=e192]: Multi-agent harness of architect, builder, verifier and tester. Acceptance criteria are written first and checked by live-runtime tests, so the builder never grades its own work.
        - generic [ref=e193]:
          - term [ref=e194]: Local models
          - definition [ref=e195]: Ollama coding agents (Gemma, Qwen) and a ComfyUI media stack on a local GPU, run in a sandbox with scoped file and command tools.
        - generic [ref=e196]:
          - term [ref=e197]: MCP tooling
          - definition [ref=e198]: Blender, DaVinci Resolve and 21st.dev connected to the agent harness for 3D, video and UI work.
        - generic [ref=e199]:
          - term [ref=e200]: LLMs in production
          - definition [ref=e201]: "Architectural decision-maker for an LLM platform on Azure Foundry and StackIT: FastAPI service layer, Kubernetes, GitOps. M.Sc. thesis on LLM and RAG systems."
      - heading "$ ls skills/" [level=3] [ref=e202]
      - list [ref=e203]:
        - listitem [ref=e204]: Agent harness engineering
        - listitem [ref=e205]: Claude Code skills
        - listitem [ref=e206]: Sub-agent design
        - listitem [ref=e207]: Prompt and context engineering
        - listitem [ref=e208]: Knowledge-graph context (graphify)
        - listitem [ref=e209]: Agent evals and QA gates
        - listitem [ref=e210]: impeccable
        - listitem [ref=e211]: frontend-design
        - listitem [ref=e212]: browser-qa
        - listitem [ref=e213]: webapp-testing
        - listitem [ref=e214]: ponytail
        - listitem [ref=e215]: hyperframes
        - listitem [ref=e216]: ffmpeg
        - listitem [ref=e217]: blender-mcp
        - listitem [ref=e218]: hf-cli
      - paragraph [ref=e219]: This portfolio was built with Claude Code and ships with a typecheck, a Playwright test harness, bundle-size budgets and a dependency audit.
    - region "$ ./scan --all projects/" [ref=e220]:
      - heading "$ ./scan --all projects/" [level=2] [ref=e221]
      - generic [ref=e222]:
        - article [ref=e223]:
          - generic [ref=e224]:
            - heading "LLM-Infrastructure Delivery" [level=3] [ref=e225]
            - generic [ref=e226]: ● FINDING
          - paragraph [ref=e227]: $ scan ./llm-infrastructure-delivery · 02.2025 – now
          - list [ref=e228]:
            - listitem [ref=e229]: Platform lead for infrastructure and application integration.
            - listitem [ref=e230]: Automated with GitOps, Kubernetes and Terraform on StackIT and Azure Foundry.
          - list [ref=e231]:
            - listitem [ref=e232]: Terraform
            - listitem [ref=e233]: ArgoCD
            - listitem [ref=e234]: Helm
            - listitem [ref=e235]: GitHub Actions
            - listitem [ref=e236]: Prometheus
            - listitem [ref=e237]: Trivy
            - listitem [ref=e238]: Renovate
            - listitem [ref=e239]: SonarQube
        - article [ref=e240]:
          - generic [ref=e241]:
            - heading "AI Approval System" [level=3] [ref=e242]
            - generic [ref=e243]: ● FINDING
          - paragraph [ref=e244]: $ scan ./ai-approval-system · 07.2025 – 03.2026
          - list [ref=e245]:
            - listitem [ref=e246]: Hardened Kubernetes, code-security automation and license management.
            - listitem [ref=e247]: Design contributions that won customer architecture approval.
          - list [ref=e248]:
            - listitem [ref=e249]: Kubernetes
            - listitem [ref=e250]: Terraform
            - listitem [ref=e251]: Kustomize
            - listitem [ref=e252]: Python
            - listitem [ref=e253]: StackIT
            - listitem [ref=e254]: IONOS
        - article [ref=e255]:
          - generic [ref=e256]:
            - heading "Deutsche Bahn Billing System" [level=3] [ref=e257]
            - generic [ref=e258]: ● FINDING
          - paragraph [ref=e259]: $ scan ./deutsche-bahn-billing-system · 05.2024 – 06.2025
          - list [ref=e260]:
            - listitem [ref=e261]: Managed cost and scalability across several AWS accounts; on-call and incident response.
            - listitem [ref=e262]: CloudFormation components held to SLAs.
          - list [ref=e263]:
            - listitem [ref=e264]: AWS
            - listitem [ref=e265]: CloudFormation
            - listitem [ref=e266]: CloudWatch
            - listitem [ref=e267]: Grafana
            - listitem [ref=e268]: ITSM
        - article [ref=e269]:
          - generic [ref=e270]:
            - heading "HMP System" [level=3] [ref=e271]
            - generic [ref=e272]: ● FINDING
          - paragraph [ref=e273]: $ scan ./hmp-system · 08.2023 – 05.2024
          - list [ref=e274]:
            - listitem [ref=e275]: "Owned the architecture: Terraform, EKS, Helm and a fully automated CI/CD pipeline."
            - listitem [ref=e276]: Encrypted, highly available multi-datacenter databases for GDPR.
          - list [ref=e277]:
            - listitem [ref=e278]: Kubernetes
            - listitem [ref=e279]: Istio
            - listitem [ref=e280]: Helm
            - listitem [ref=e281]: Ansible
            - listitem [ref=e282]: AWS EKS
        - article [ref=e283]:
          - generic [ref=e284]:
            - heading "Smart Manufacturing Execution System" [level=3] [ref=e285]
            - generic [ref=e286]: ● FINDING
          - paragraph [ref=e287]: $ scan ./smart-manufacturing-execution-system · 01.2025 – 10.2025
          - list [ref=e288]:
            - listitem [ref=e289]: Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.
            - listitem [ref=e290]: MQTT messaging and Python data processing.
          - list [ref=e291]:
            - listitem [ref=e292]: Next.js
            - listitem [ref=e293]: NestJS
            - listitem [ref=e294]: Vue
            - listitem [ref=e295]: Python
            - listitem [ref=e296]: Raspberry Pi
        - article [ref=e297]:
          - generic [ref=e298]:
            - heading "Sonepar E-commerce Mobile App" [level=3] [ref=e299]
            - generic [ref=e300]: ● FINDING
          - paragraph [ref=e301]: $ scan ./sonepar-e-commerce-mobile-app · 2021 – 2023
          - list [ref=e302]:
            - listitem [ref=e303]: "Led the POC phase: validated feasibility and set the roadmap with stakeholders."
            - listitem [ref=e304]: "Owned DevOps: CI/CD on Docker, GitLab and Jenkins, plus SonarQube and Dependency-Track for code quality and vulnerability monitoring. Releases became repeatable, with fewer build failures."
          - list [ref=e305]:
            - listitem [ref=e306]: React Native
            - listitem [ref=e307]: TypeScript
            - listitem [ref=e308]: Jenkins
            - listitem [ref=e309]: AWS
            - listitem [ref=e310]: Android
            - listitem [ref=e311]: SonarQube
            - listitem [ref=e312]: Dependency-Track
    - region "$ cat education.md" [ref=e313]:
      - heading "$ cat education.md" [level=2] [ref=e314]
      - article [ref=e315]:
        - heading "M.Sc. Computer Science · University of Hagen" [level=3] [ref=e316]
        - paragraph [ref=e317]: 2023 – 2026
        - paragraph [ref=e318]: "Thesis: LLM and RAG systems in knowledge management"
      - article [ref=e319]:
        - heading "B.Sc. Computer Science · University of Applied Sciences Darmstadt" [level=3] [ref=e320]
        - paragraph [ref=e321]: 2018 – 2021
        - paragraph [ref=e322]: "Focus: unsupervised machine learning"
      - heading "$ locale -a" [level=3] [ref=e323]
      - list [ref=e324]:
        - listitem [ref=e325]: English
        - listitem [ref=e326]: German
        - listitem [ref=e327]: Vietnamese
        - listitem [ref=e328]: French (beginner)
        - listitem [ref=e329]: Chinese (beginner)
  - contentinfo "$ ./contact.sh" [ref=e330]:
    - heading "$ ./contact.sh" [level=2] [ref=e331]
    - paragraph [ref=e332]:
      - link "Download CV (PDF)" [ref=e333] [cursor=pointer]:
        - /url: /Hieu_Le_CV.pdf
      - link "LinkedIn" [ref=e334] [cursor=pointer]:
        - /url: https://www.linkedin.com/in/hieule148/
      - link "lehieu.jo@gmail.com" [ref=e335] [cursor=pointer]:
        - /url: mailto:lehieu.jo@gmail.com
      - link "+84 8696 41612" [ref=e336] [cursor=pointer]:
        - /url: tel:+84869641612
    - paragraph [ref=e337]: "built with: qwen4:35B with claude harness, zero coding like a \"cave-man\", three.js, strict CSP and a lot of passions"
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