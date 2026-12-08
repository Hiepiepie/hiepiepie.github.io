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

export interface Stage { id: string; label: string; tools: string[] }
export const stages: Stage[] = [
  { id: 'code', label: 'Code', tools: ['Python', 'FastAPI', 'TypeScript', 'Kotlin', 'Spring'] },
  { id: 'build', label: 'Build', tools: ['Docker', 'GitHub Actions', 'GitLab CI', 'Jenkins'] },
  { id: 'scan', label: 'Scan', tools: ['Trivy', 'SonarQube', 'Renovate', 'KMS', 'Secret management'] },
  { id: 'deploy', label: 'Deploy', tools: ['Terraform', 'Helm', 'Kustomize', 'ArgoCD', 'GitOps'] },
  { id: 'run', label: 'Run', tools: ['Kubernetes', 'Istio', 'AWS EKS', 'Azure', 'StackIT'] },
  { id: 'observe', label: 'Observe', tools: ['Prometheus', 'Grafana', 'ELK', 'Promtail'] },
]

export interface Job { company: string; role: string; place: string; period: string; points: string[]; tech: string[] }
export const jobs: Job[] = [
  {
    company: 'Capgemini SE', role: 'Senior Platform Engineer', place: 'Düsseldorf, DE', period: '07.2025 – now',
    points: [
      'Hybrid backend/platform engineer on projects for a German administration.',
      'Run cloud environments (StackIT, Azure Foundry); architectural decision-maker for the LLM system.',
      'Build Python/FastAPI APIs between services and the LLM.',
    ],
    tech: ['Kubernetes', 'Terraform', 'Trivy', 'KMS', 'GitOps', 'Istio', 'Azure Foundry'],
  },
  {
    company: 'Haeger Consulting GmbH', role: 'Platform Engineer', place: 'Bonn, DE', period: '08.2023 – 06.2025',
    points: [
      'AWS infrastructure as code (CloudFormation, Terraform) on EKS with Helm.',
      'Automated image build to provisioning lifecycle in Docker and Kubernetes.',
      'GDPR-compliant, highly available multi-datacenter databases; Istio and ELK.',
    ],
    tech: ['Terraform', 'Kubernetes', 'GitOps', 'AWS EKS', 'ECS', 'IAM'],
  },
  {
    company: 'Materna Information & Communications SE', role: 'Cloud Engineer', place: 'Frankfurt, DE', period: '11.2021 – 08.2023',
    points: [
      'CI/CD with Docker, GitLab, Jenkins and SonarQube for code quality and security.',
      'Project lead; serverless backends (Kotlin, Spring Boot) and React/TypeScript frontends.',
    ],
    tech: ['TypeScript', 'Python', 'AWS', 'Azure DevOps'],
  },
  {
    company: 'Pipepredict GmbH', role: 'Software Engineer', place: 'Darmstadt, DE', period: '08.2019 – 12.2021',
    points: ['Web development with React and Node.js; bachelor thesis on supervised ML for leak detection.'],
    tech: ['React', 'TypeScript', 'Python', 'Machine Learning'],
  },
]

export interface Project { name: string; period: string; points: string[]; tech: string[] }
export const projects: Project[] = [
  {
    name: 'LLM-Infrastructure Delivery', period: '02.2025 – now',
    points: ['Platform lead for infrastructure and application integration.', 'GitOps, Kubernetes, Terraform automation on StackIT and Azure Foundry.'],
    tech: ['Terraform', 'ArgoCD', 'Helm', 'GitHub Actions', 'Prometheus', 'Trivy', 'Renovate', 'SonarQube'],
  },
  {
    name: 'AI Approval System', period: '07.2025 – 03.2026',
    points: ['Hardened Kubernetes, code-security automation and license management.', 'Design contributions that won customer architecture approval.'],
    tech: ['Kubernetes', 'Terraform', 'Kustomize', 'Python', 'StackIT', 'IONOS'],
  },
  {
    name: 'Deutsche Bahn Billing System', period: '05.2024 – 06.2025',
    points: ['Multi-account AWS cost and scalability management; on-call and incident response.', 'CloudFormation components held to SLAs.'],
    tech: ['AWS', 'CloudFormation', 'CloudWatch', 'Grafana', 'ITSM'],
  },
  {
    name: 'HMP System', period: '08.2023 – 05.2024',
    points: ['Owned architecture: Terraform, EKS, Helm, fully automated CI/CD.', 'Encrypted, highly available multi-datacenter databases for GDPR.'],
    tech: ['Kubernetes', 'Istio', 'Helm', 'Ansible', 'AWS EKS'],
  },
  {
    name: 'Smart Manufacturing Execution System', period: '01.2025 – 10.2025',
    points: ['Full-stack IoT platform across AWS, Alibaba Cloud and on-prem.', 'MQTT messaging and Python data processing.'],
    tech: ['Next.js', 'NestJS', 'Vue', 'Python', 'Raspberry Pi'],
  },
]

export const certs = [
  { name: 'Certified Kubernetes Administrator', by: 'The Linux Foundation', date: '08.2026' },
  { name: 'Certified STACKIT Cloud Engineer', by: 'STACKIT', date: '05.2026' },
  { name: 'AWS Developer Associate', by: 'AWS', date: '08.2022' },
]

export const education = [
  { school: 'University of Hagen', degree: 'M.Sc. Computer Science', period: '2023 – 2026', note: 'Thesis: LLM and RAG systems in knowledge management' },
  { school: 'University of Applied Sciences Darmstadt', degree: 'B.Sc. Computer Science', period: '2018 – 2021', note: 'Focus: unsupervised machine learning' },
]

export const languages = ['English', 'German', 'Vietnamese', 'French (beginner)', 'Chinese (beginner)']
