// Full-length CV text (the website's src/content.ts is a condensed version of this).
// Transcribed from the previous PDF; only spelling was corrected. The AI section, certs, education, languages and
// contact details are imported from src/content.ts by scripts/build-cv.mjs so the site and the PDF never drift.

export interface Bullet { label?: string; text: string }
export interface Entry {
  title: string // company or project name
  place?: string
  role?: string
  period: string
  intro?: string
  bullets?: Bullet[]
  tech: string
}

export const experience: Entry[] = [
  {
    title: 'Capgemini SE', place: 'Düsseldorf, Germany', role: 'Senior Platform Engineer', period: '07.2025 – current',
    intro: 'Worked as a senior hybrid Backend/Platform engineer in the projects for a German Administration.',
    bullets: [
      { text: 'Manage the cloud environments (StackIT, Azure Foundry) including development and resources management.' },
      { text: 'Architectural decision-making role for the LLM System.' },
      { text: 'Develop diverse APIs for communication between services and the LLM model using Python and FastAPI.' },
    ],
    tech: 'Kubernetes, Terraform, Secret Management, Trivy, KMS, GitOps, Istio, Multi-cloud migration, Azure Foundry',
  },
  {
    title: 'Haeger Consulting GmbH', place: 'Bonn, Germany', role: 'Platform Engineer', period: '08.2023 – 06.2025',
    bullets: [
      { label: 'Cloud Management', text: 'Managed and optimized cloud infrastructure using AWS services, ensuring cost efficiency, scalability, and adherence to SLAs through tools like CloudFormation, Cloud Watch and Logs.' },
      { label: 'Billing & Integration', text: 'Streamlined sales billing, revenue allocation, and SAP integration using ITSM tools to ensure accurate financial reporting and ledger updates.' },
      { label: 'Infrastructure & Automation', text: 'Designed and implemented Infrastructure as Code (IaC) using CloudFormation and Terraform for consistent, scalable deployments in EKS clusters with Helm Charts.' },
      { label: 'DevOps', text: 'Built robust development and production platform in AWS, automate lifecycle processes from image builds to infrastructure provisioning in Docker and Kubernetes environments.' },
      { label: 'Operational Efficiency', text: 'Ensured GDPR compliance and high availability of databases distributed across multiple data centers, leveraging Istio for service mesh and the ELK stack for monitoring and logging.' },
    ],
    tech: 'Terraform, Kubernetes, GitOps, AWS EKS, AWS ECS, AWS IAM',
  },
  {
    title: 'Materna Information & Communications SE', place: 'Frankfurt am Main, Germany', role: 'Cloud Engineer', period: '11.2021 – 08.2023',
    bullets: [
      { label: 'Infrastructure', text: 'Built CI/CD pipelines with Docker, GitLab, and Jenkins; integrated tools like SonarQube for code quality and security. Managing Authentication and Observation for applications in AWS.' },
      { label: 'Management', text: 'Lead role in several projects, defined project roadmaps, and delivered web applications to enhance collaboration using modern, scalable technologies.' },
      { label: 'Cloud & IoT Solutions', text: 'Utilized Azure and AWS in provisioning and managing platform for applications.' },
      { label: 'Full-Stack Development', text: 'Developed serverless backends with Kotlin and Spring Boot; created responsive frontends with React.js and TypeScript.' },
      { label: 'Operational Impact', text: 'Streamlined workflows, enhanced team performance, and optimized on-site communication systems.' },
    ],
    tech: 'TypeScript, Python, AWS, Azure DevOps, Azure Container Apps',
  },
  {
    title: 'Pipepredict GmbH', place: 'Darmstadt, Germany', role: 'Software Engineer', period: '08.2019 – 12.2021',
    intro: 'Assisted the colleagues with web development, where I gained my first experience with React.js and Node.js. Following that, I completed my Bachelor’s thesis on the topic: “Comparing Supervised Machine Learning for Leak Detection.” The technical environment for this project included data processing, data visualization, machine learning with Python, and ML optimization.',
    tech: 'ReactJS, TypeScript, Python, Machine Learning',
  },
]

export const projects: Entry[] = [
  {
    title: 'LLM-Infrastructure Delivery', period: '02.2025 – current',
    bullets: [
      { text: 'As Platform Lead, take ownership of the infrastructure and application integration.' },
      { text: 'Coordinated team members and support the developers in LLM integration and development.' },
      { text: 'Achieved automation and infrastructure stability using GitOps, Kubernetes, Terraform, and StackIT, Azure Foundry Models.' },
      { text: 'Coordinated developer-customer collaboration to support system integration.' },
    ],
    tech: 'Terraform, Kubernetes, ArgoCD, Helm, GitHub Actions, Grafana, Prometheus, Promtail, Trivy, Renovate, SonarQube',
  },
  {
    title: 'AI Approval System', period: '07.2025 – 03.2026',
    bullets: [
      { text: 'Worked in parallel with the backend-microservice team to develop diverse APIs in Python.' },
      { text: 'Provide contributions to system design and technical direction, achieve architectural excellence approval from the customer.' },
      { text: 'Leverage GitOps, Kubernetes, Terraform, and hybrid multi-cloud setups to manage infrastructure and delivery pipelines.' },
      { text: 'Hardened Kubernetes infrastructure, ensure code security automation and managing licenses.' },
      { text: 'Coordinated cross-team collaboration to support product development and integration.' },
    ],
    tech: 'Terraform, Grafana, Prometheus, GitHub, Kubernetes, Helm, Kustomize, Python, TypeScript, StackIT, IONOS',
  },
  {
    title: 'Deutsche Bahn Billing System', period: '05.2024 – 06.2025',
    bullets: [
      { text: 'Managed and optimized multiple AWS cloud accounts, ensuring cost efficiency and scalability.' },
      { text: 'Participated in on-call duty to ensure business operational of the services.' },
      { text: 'Ensured seamless operation of IT infrastructure, including troubleshooting and proactive monitoring, infrastructure and application incidents response and report.' },
      { text: 'Implemented and customized infrastructure components with CloudFormation while ensuring service availability and adherence to SLAs.' },
      { text: 'Coordinated and conducted platform analysis and issue resolution, followed by thorough documentation and reporting.' },
      { text: 'Advanced operational management concepts and ensured continuous improvement processes for infrastructure and services.' },
    ],
    tech: 'ITSM, AWS EC2, bash, Oracle DB, AWS CloudWatch, Grafana, AWS CloudFormation',
  },
  {
    title: 'HMP System', period: '08.2023 – 05.2024',
    bullets: [
      { text: 'Owned infrastructure architecture and technical decisions, designing and implementing the full platform stack.' },
      { text: 'Built the cloud infrastructure with Terraform (IaC) and deployed services on AWS EKS using Docker and Helm.' },
      { text: 'Architected high-availability, encrypted databases across multiple data centers to meet GDPR requirements.' },
      { text: 'Designed and implemented a fully automated CI/CD pipeline for container builds, testing, and infrastructure provisioning.' },
      { text: 'Established reliable deployment and operations workflows for scalable Kubernetes-based services.' },
    ],
    tech: 'Kubernetes, Istio, Helm, VM VirtualBox, Ansible, AWS EKS',
  },
  {
    title: 'Smart Manufacturing Execution System (SMES)', period: '01.2025 – 10.2025',
    bullets: [
      { text: 'Developed a full-stack application (VueJS, NextJS, Python and Kotlin) integrating IoT devices with hybrid cloud environments (AWS, Alibaba Cloud, and on-prem systems) to enable real-time factory digitalization.' },
      { text: 'Designed system architecture and implemented core functionalities using TypeScript (Next.js, NestJS) and IoT scripting with Python.' },
      { text: 'Managed infrastructure, including Mosquitto for MQTT messaging and Python for data processing.' },
      { text: 'Led cloud and on-prem integration, ensuring scalability and reliability across environments.' },
      { text: 'Team coordination for efficient task division and work direction.' },
    ],
    tech: 'NextJS, NestJS, VueJS, Python, Raspberry Pi IoT, TypeScript',
  },
  {
    title: 'Sonepar Cross-platform E-commerce Mobile Application (Materna SE)', period: '2021 – 2023', // period: inferred from the Materna tenure, confirm
    bullets: [
      { text: 'Led the POC phase, validating technical feasibility and defining the project roadmap with stakeholders.' },
      { text: 'Took ownership of DevOps and project configuration, implementing CI/CD pipelines with Docker, GitLab, and Jenkins; reduced deployment time and enabled repeatable releases.' },
      { text: 'Integrated SonarQube and Dependency-Track to improve code quality and vulnerability monitoring; increased transparency in security and technical debt.' },
      { text: 'Optimized build and delivery pipelines, stabilizing releases and reducing build failures across environments.' },
    ],
    tech: 'React Native, Jenkins, TypeScript, AWS, Android',
  },
  {
    title: 'MIT Showcase (Materna SE)', period: '2021 – 2022',
    bullets: [
      { text: 'Enhanced team performance by introducing best practices for coding, testing, AWS and Azure service usage.' },
      { text: 'Developed IoT services in AWS and Azure environments, hosted on a Raspberry Pi for on-site communication. The tech stack includes React.js, Python, Azure DevOps, Azure Functions and AWS IoT Core.' },
      { text: 'Delivered a scalable IoT solution with low-latency communication between devices and the cloud.' },
      { text: 'Successfully ensured real-time monitoring and notifications, enhancing user experience and operational efficiency.' },
      { text: 'Streamlined on-site communication using the Raspberry Pi, reducing dependency on additional hardware or manual interventions.' },
    ],
    tech: 'AWS IoT Core, Serverless microservices, Python, Azure DevOps',
  },
]

export const skills = [
  'Kubernetes', 'Linux distributions', 'Helm', 'ITSM', 'AWS', 'Azure', 'GCP', 'Terraform', 'Python',
  'Containerization (Docker)', 'Cloud-based software architecture', 'Ansible', 'Git and CI/CD', 'ELK stack',
  'Observability stack for cloud and Kubernetes', 'GitOps (ArgoCD)', 'Java', 'TypeScript', 'Spring', 'Quarkus',
  'Proficient in working and developing LLM systems',
]

export const education = [
  { school: 'University of Applied Sciences Darmstadt', degree: 'Bachelor of Science, Computer Science', period: '2018 – 2021', note: 'Curriculum focus: Unsupervised Machine Learning' },
  { school: 'University of Hagen', degree: 'Master of Science, Computer Science', period: '2023 – 2026', note: 'Graduate project and thesis: LLM and RAG System in Knowledge Management' },
]

export const awards = [{ name: 'Scholarship for international student at Hochschule Darmstadt', date: '09.2021' }]
