// Single source of truth. Rendered to semantic HTML at build/runtime; scenes read `stages`.
export const profile = {
  name: 'Hieu Le',
  title: 'Senior Platform Engineer · DevSecOps',
  tagline: 'Kubernetes, GitOps and security automation for regulated, multi-cloud platforms.',
  email: 'lehieu.jo@gmail.com',
  phone: '+84 8696 41612',
  linkedin: 'https://www.linkedin.com/in/hieule148/',
  cv: 'Hieu_Le_CV.pdf',
}

// DRAFT: the achieved / benefit lines are written only from facts already in this file and the CV (no figures invented).
// The author must confirm each one before it is treated as evidence (see PRODUCT.md).
export interface Stage { id: string; label: string; demo: string; achieved: string; benefit: string; tools: string[] }
export const stages: Stage[] = [
  {
    id: 'code', label: 'Code', demo: 'git push → pull request → review',
    achieved: 'Built Python/FastAPI services between applications and the LLM, Kotlin/Spring Boot backends and React/TypeScript frontends. Application code and the platform it runs on are designed together, not handed over.',
    benefit: 'An LLM system in production on Azure Foundry and StackIT, behind a FastAPI service layer.',
    tools: ['Python', 'FastAPI', 'TypeScript', 'Kotlin', 'Spring'],
  },
  {
    id: 'build', label: 'Build', demo: 'docker build → image tagged → pushed',
    achieved: 'Automated the image lifecycle from build to provisioning in Docker and Kubernetes, with CI/CD on GitLab, Jenkins and GitHub Actions. The pipeline produces every release, so every build takes the same path.',
    benefit: 'Repeatable releases. On the Sonepar app, the Jenkins and GitLab pipelines also cut build failures.',
    tools: ['Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins'],
  },
  {
    id: 'scan', label: 'Scan', demo: 'trivy image → finding → patched, gate passes',
    achieved: 'Put Trivy and SonarQube on every build, automated code-security and license checks, and added Renovate, KMS-backed encryption and managed secrets. Checks run on every change, not at the end, and nothing sensitive lives in git.',
    benefit: 'Vulnerable images and code stop at the gate, before they reach a cluster.',
    tools: ['Trivy', 'SonarQube', 'Renovate', 'KMS', 'Secret management'],
  },
  {
    id: 'deploy', label: 'Deploy', demo: 'argocd sync → rolling update, replica by replica',
    achieved: 'Delivered hardened Kubernetes through GitOps (ArgoCD, Helm, Kustomize), with Terraform for infrastructure on StackIT, Azure and AWS. Git is the source of truth: every change to an environment is reviewed, versioned and reproducible.',
    benefit: 'Design contributions won customer architecture approval for the AI Approval System.',
    tools: ['Terraform', 'Helm', 'Kustomize', 'ArgoCD', 'GitOps'],
  },
  {
    id: 'run', label: 'Run', demo: 'pod crashes → Kubernetes recreates it',
    achieved: 'Owned the EKS architecture (Helm, Istio) and ran cloud environments on StackIT and Azure for a German administration. Databases are encrypted, highly available across multiple datacenters and meet GDPR.',
    benefit: 'Highly available platforms across AWS, Azure and StackIT, with GDPR-compliant data.',
    tools: ['Kubernetes', 'Istio', 'AWS EKS', 'Azure', 'StackIT'],
  },
  {
    id: 'observe', label: 'Monitoring', demo: 'metric spikes → alert fires → on-call',
    achieved: 'Ran monitoring and logging on Prometheus, Grafana and ELK, plus on-call and incident response for the Deutsche Bahn billing system. Alerts and dashboards show platform state, and on-call acts on them.',
    benefit: 'Components held to their SLAs, with AWS cost and scalability managed across several accounts.',
    tools: ['Prometheus', 'Grafana', 'ELK', 'Promtail'],
  },
]

// `logo` keys a drawing in scenes/logos-data.ts; it is shown beside the card on hover.
export interface Job { company: string; role: string; place: string; period: string; points: string[]; tech: string[]; logo?: string }
export const jobs: Job[] = [
  {
    company: 'Capgemini SE', role: 'Senior Platform Engineer', place: 'Düsseldorf, DE', period: '07.2025 – now', logo: 'capgemini',
    points: [
      'Hybrid backend/platform engineer on projects for a German administration.',
      'Run the cloud environments (StackIT, Azure Foundry) and make the architecture decisions for the LLM system.',
      'Build Python/FastAPI APIs between services and the LLM.',
    ],
    tech: ['Kubernetes', 'Terraform', 'Trivy', 'KMS', 'GitOps', 'Istio', 'Azure Foundry'],
  },
  {
    company: 'Haeger Consulting GmbH', role: 'Platform Engineer', place: 'Bonn, DE', period: '08.2023 – 06.2025', logo: 'haeger',
    points: [
      'AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.',
      'Automated image build to provisioning lifecycle in Docker and Kubernetes.',
      'GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.',
    ],
    tech: ['Terraform', 'Kubernetes', 'GitOps', 'AWS EKS', 'ECS', 'IAM'],
  },
  {
    company: 'Materna Information & Communications SE', role: 'Cloud Engineer', place: 'Frankfurt, DE', period: '11.2021 – 08.2023', logo: 'materna',
    points: [
      'CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.',
      'Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.',
    ],
    tech: ['TypeScript', 'Python', 'AWS', 'Azure DevOps'],
  },
  {
    company: 'Pipepredict GmbH', role: 'Software Engineer', place: 'Darmstadt, DE', period: '08.2019 – 12.2021', logo: 'pipepredict',
    points: ['Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.'],
    tech: ['React', 'TypeScript', 'Python', 'Machine Learning'],
  },
]

export interface Project { name: string; period: string; points: string[]; tech: string[] }
export const projects: Project[] = [
  {
    name: 'LLM-Infrastructure Delivery', period: '02.2025 – now',
    points: ['Platform lead for infrastructure and application integration.', 'Automated with GitOps, Kubernetes and Terraform on StackIT and Azure Foundry.'],
    tech: ['Terraform', 'ArgoCD', 'Helm', 'GitHub Actions', 'Prometheus', 'Trivy', 'Renovate', 'SonarQube'],
  },
  {
    name: 'AI Approval System', period: '07.2025 – 03.2026',
    points: ['Hardened Kubernetes, code-security automation and license management.', 'Design contributions that won customer architecture approval.'],
    tech: ['Kubernetes', 'Terraform', 'Kustomize', 'Python', 'StackIT', 'IONOS'],
  },
  {
    name: 'Deutsche Bahn Billing System', period: '05.2024 – 06.2025',
    points: ['Managed cost and scalability across several AWS accounts; on-call and incident response.', 'CloudFormation components held to SLAs.'],
    tech: ['AWS', 'CloudFormation', 'CloudWatch', 'Grafana', 'ITSM'],
  },
  {
    name: 'HMP System', period: '08.2023 – 05.2024',
    points: ['Owned the architecture: Terraform, EKS, Helm and a fully automated CI/CD pipeline.', 'Encrypted, highly available multi-datacenter databases for GDPR.'],
    tech: ['Kubernetes', 'Istio', 'Helm', 'Ansible', 'AWS EKS'],
  },
  {
    name: 'Smart Manufacturing Execution System', period: '01.2025 – 10.2025',
    points: ['Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.', 'MQTT messaging and Python data processing.'],
    tech: ['Next.js', 'NestJS', 'Vue', 'Python', 'Raspberry Pi'],
  },
  {
    name: 'Sonepar E-commerce Mobile App', period: '2021 – 2023', // period: inferred from the Materna tenure, confirm
    points: [
      'Led the POC phase: validated feasibility and set the roadmap with stakeholders.',
      'Owned DevOps: CI/CD on Docker, GitLab and Jenkins, plus SonarQube and Dependency-Track for code quality and vulnerability monitoring. Releases became repeatable, with fewer build failures.',
    ],
    tech: ['React Native', 'TypeScript', 'Jenkins', 'AWS', 'Android', 'SonarQube', 'Dependency-Track'],
  },
]

export const certs = [
  { name: 'Certified Kubernetes Administrator', by: 'The Linux Foundation', date: '08.2026', logo: 'kubernetes' },
  { name: 'Certified STACKIT Cloud Engineer', by: 'STACKIT', date: '05.2026', logo: 'stackit' },
  { name: 'AWS Developer Associate', by: 'AWS', date: '08.2022', logo: 'aws' },
]

export const education = [
  { school: 'University of Hagen', degree: 'M.Sc. Computer Science', period: '2023 – 2026', note: 'Thesis: LLM and RAG systems in knowledge management' },
  { school: 'University of Applied Sciences Darmstadt', degree: 'B.Sc. Computer Science', period: '2018 – 2021', note: 'Focus: unsupervised machine learning' },
]

export const languages = ['English', 'German', 'Vietnamese', 'French (beginner)', 'Chinese (beginner)']

// DRAFT: written from the tooling configured on the author's machine; review every claim before publishing.
export const ai = {
  lead: 'I plan, build and verify software with Claude Code and Antigravity every day. The part I own is the harness around the model: written rules, test gates and independent review, so I can stand behind the result.',
  stack: [
    { tool: 'Claude Code', how: 'Daily driver for agentic coding, refactors and reviews. Project rules, custom skills and sub-agents form the harness that encodes how I want work done.' },
    { tool: 'Antigravity', how: 'Agent-first IDE that runs under the same project rules as Claude Code. I use it for scoping interviews and planning before any code is written.' },
    { tool: 'Agent Factory', how: 'Multi-agent harness of architect, builder, verifier and tester. Acceptance criteria are written first and checked by live-runtime tests, so the builder never grades its own work.' },
    { tool: 'Local models', how: 'Ollama coding agents (Gemma, Qwen) and a ComfyUI media stack on a local GPU, run in a sandbox with scoped file and command tools.' },
    { tool: 'MCP tooling', how: 'Blender, DaVinci Resolve and 21st.dev connected to the agent harness for 3D, video and UI work.' },
    { tool: 'LLMs in production', how: 'Architectural decision-maker for an LLM platform on Azure Foundry and StackIT: FastAPI service layer, Kubernetes, GitOps. M.Sc. thesis on LLM and RAG systems.' },
  ],
  skills: [
    'Agent harness engineering', 'Claude Code skills', 'Sub-agent design', 'Prompt and context engineering', 'Knowledge-graph context (graphify)', 'Agent evals and QA gates',
    'impeccable', 'frontend-design', 'browser-qa', 'webapp-testing', 'ponytail', 'hyperframes', 'ffmpeg', 'blender-mcp', 'hf-cli',
  ],
  // Files live in public/. The 10 MB mp4 is never fetched until the visitor presses play (preload="none").
  demo: {
    src: 'brag.mp4',
    poster: 'brag-poster.jpg',
    caption: 'MovieStudio, built with AI: a local-only app that turns a prompt into a video series on my own GPU. 21-second sample, sound on.',
  },
  proof: 'This portfolio was built with Claude Code and ships with a typecheck, a Playwright test harness, bundle-size budgets and a dependency audit.',
}
