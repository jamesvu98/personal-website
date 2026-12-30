export type ProjectItem = {
  title: string;
  desc: string;
  stack: string[];
  links: { github?: string; live?: string };
};

export const projects: ProjectItem[] = [
  {
    title: "James Vu",
    desc: "The website you're looking at right now :)",
    stack: ["TypeScript", "React", "TanStack Start", "Tailwind CSS"],
    links: {
      github: "https://github.com/jamesvu98/personal-website",
    },
  },
];

// ======================================================================================

export const technologies = [
  "Go (Golang)",
  "AWS",
  "Kubernetes & Helm",
  "TypeScript",
  "Terraform / OpenTofu",
  "Python",
  "OpenTelemetry",
  "GitHub Actions",
];

// ======================================================================================

export type WorkExperienceItem = {
  id: string;
  company: string;
  duration: string;
  role: string;
  points: string[];
  link: string;
};

export const workExperience: WorkExperienceItem[] = [
  {
    id: "macquarie-group",
    company: "Macquarie Group",
    duration: "JUL 2024 - PRESENT",
    role: "Software / Platform Engineer",
    points: [
      "Architected and implemented an event-driven workflow engine in Go to automate AWS application account provisioning, using retryable, idempotent checkpoints with distributed task queues and Dead Letter Queues (DLQs) for zero-loss execution.",
      "Led migration of overprovisioned enterprise storage filesystems (AWS FSx / NetApp ONTAP) to downsized tiers via continuous replication, DNS cutover abstractions, and coordinated host remounts, saving >$60k USD/month; modernized cost pipelines with DuckDB vectorized SQL.",
      "Built the core developer platform backend in Go, adding an in-process cache using singleflight deduplication and background Stale-While-Revalidate (SWR) goroutines plus thread-safe token renewal with sync.RWMutex to prevent thundering-herd rate limits.",
      "Owned engineering investigations with AWS and NetApp during a major trading disruption, tracing network traffic to pinpoint Palo Alto firewall drops of out-of-window TCP RST packets from NFS storage servers.",
      "Engineered multi-account AWS CloudFormation StackSet governance via GitHub Actions and built a custom Kubernetes operator to sync secrets across CyberArk PAM, Vault, and AWS subaccounts within Secure By Design boundaries.",
      "Instrumented multi-step asynchronous workflows with OpenTelemetry (OTel) for end-to-end distributed tracing, and automated enterprise AI compliance evaluations and multi-region AWS Bedrock Guardrails.",
    ],
    link: "https://www.macquarie.com",
  },
  {
    id: "zip-co",
    company: "Zip Co",
    duration: "MAR 2023 - JUL 2024",
    role: "Platform Engineer",
    points: [
      "Developed, socialised, and onboarded disaster recovery solutions and playbooks to developer teams for their infrastructure resources (S3, DynamoDB, ElastiCache, OpenSearch, GitLab projects and secrets). Leveraged both AWS-native backup capabilities to improve our DR capabilities as well as custom solutions built using TypeScript and Golang to address gaps in existing native capabilities.",
      "Leveraged event-based automation to create flows that allowed developers to independently modify their application secrets. This removed the need for devs to share secrets to the Platform team to manually update the Vault server, uplifting the security, reliability, and efficiency of our application secrets management process.",
      "Planned and implemented migration of existing Cloudflare firewall rules to the new Cloudflare Ruleset Engine due to deprecation of existing firewall rules. Also made improvements to our edge-engineering monorepo to simplify management of Terraform provider versions across all modules in the monorepo.",
    ],
    link: "https://zip.co",
  },
  {
    id: "ato",
    company: "ATO",
    duration: "FEB 2021 - MAR 2023",
    role: "Cloud Engineer",
    points: [
      "Automated testing of new cloud infrastructure deployments using Python to ensure that they are configured correctly as per requirements. Test suite covered resources that were provisioned from a variety of AWS services including EC2, S3, IAM, Route53, EFS, and KMS.",
      "Developed automated test suite using Open Policy Agent that enforced policies defined for newly provisioned infrastructure from Terraform. Significantly simplified a major component of existing IaC testing framework and decoupled policy enforcement from IaC development.",
      "Uplifted security of cloud platform with IaC. Security improvements included leveraging Gateway Endpoints to restrict traffic to S3 buckets containing sensitive data. Leveraged KMS to enable role separation between resources.",
      "Created PowerShell script to automate downloads of R packages to collate R package and RPM dependencies. Leveraged HTTP requests and tree data structure traversal algorithms to efficiently download packages and their dependencies. This allowed for automated flagging of missing dependencies for required R packages.",
    ],
    link: "https://ato.gov.au",
  },
];

// ======================================================================================

export type ReferenceItem = {
  title: string;
  desc: string;
  tags: string[];
  type: "html" | "external" | "pdf";
  href: string;
  addedDate: string;
};

export const references: ReferenceItem[] = [
  {
    title: "Design Patterns Atlas",
    desc: "Interactive spatial knowledge map and live learning lab for all 23 Gang of Four software engineering design patterns, with pan/zoom exploration, concept connections, interactive simulations, guided tours, a pattern-finder quiz, and TypeScript/Python code examples.",
    tags: ["Software Design", "Interactive Guide"],
    type: "html",
    href: "/references/design-patterns-atlas.html",
    addedDate: "2026-12-30",
  },
];
