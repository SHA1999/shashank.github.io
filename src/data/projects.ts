// src/data/projects.ts

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  overview: string;
  emoji: string;
  color: string;
  gradient: string;
  status: 'production' | 'active' | 'completed';
  tech: string[];
  keyLearnings: string[];
  architecture: ArchNode[];
}

export interface ArchNode {
  layer: string;
  components: string[];
}

export const projects: Project[] = [
  {
    id: 'home-loan',
    title: 'Home Loan Digital Platform',
    subtitle: 'End-to-End Digital Mortgage Experience',
    emoji: '🏠',
    color: '#6366F1',
    gradient: 'from-indigo-600 to-purple-700',
    status: 'production',
    overview:
      'A full-stack digital platform enabling customers to apply for, track, and manage home loans entirely online. The platform handles loan origination, document verification, credit assessment workflows, and real-time status updates — reducing processing time by 60%.',
    tech: ['Next.js', 'Node.js', 'TypeScript', 'AWS ECS', 'DynamoDB', 'Lambda', 'Cognito', 'API Gateway', 'S3'],
    keyLearnings: [
      'Designing event-driven architectures for complex loan state machines',
      'Implementing secure document upload and verification pipelines',
      'Optimising DynamoDB single-table design for high-read banking workloads',
      'Building resilient microservices with circuit breakers and retry logic',
    ],
    architecture: [
      { layer: 'Frontend', components: ['Next.js App', 'React UI', 'Tailwind CSS'] },
      { layer: 'API Layer', components: ['API Gateway', 'Node.js Services', 'Lambda Functions'] },
      { layer: 'Auth', components: ['AWS Cognito', 'JWT Tokens', 'MFA'] },
      { layer: 'Data', components: ['DynamoDB', 'S3 Documents', 'ElastiCache'] },
      { layer: 'Infrastructure', components: ['ECS Fargate', 'CloudWatch', 'CloudFormation'] },
    ],
  },
  {
    id: 'ai-agent-engineering',
    title: 'AI Agent Engineering Platform',
    subtitle: 'Multi-Agent Developer Workflow Automation',
    emoji: '🤖',
    color: '#A855F7',
    gradient: 'from-purple-600 to-pink-700',
    status: 'active',
    overview:
      'A multi-agent system that automates software engineering tasks — automated code review, test generation, documentation drafting, and PR analysis — using Claude Code and OpenAI Codex. Reduced manual code review effort by 40% for the engineering team.',
    tech: ['Python', 'Claude Code', 'OpenAI Codex', 'LangChain', 'Node.js', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    keyLearnings: [
      'Designing reliable multi-agent orchestration with clear role separation',
      'Building prompt engineering frameworks for consistent AI outputs',
      'Implementing human-in-the-loop checkpoints for critical decisions',
      'Managing LLM context windows for large codebases efficiently',
    ],
    architecture: [
      { layer: 'Agents', components: ['Review Agent', 'Test Agent', 'Doc Agent', 'Orchestrator'] },
      { layer: 'LLM Layer', components: ['Claude Code API', 'OpenAI Codex', 'Embedding Models'] },
      { layer: 'Integration', components: ['GitHub API', 'Jira API', 'Slack Webhooks'] },
      { layer: 'Data', components: ['Vector Store', 'PostgreSQL', 'Redis Cache'] },
      { layer: 'Infra', components: ['Docker', 'GitHub Actions', 'AWS Lambda'] },
    ],
  },
  {
    id: 'developer-intelligence',
    title: 'Developer Intelligence Platform',
    subtitle: 'Engineering Productivity Analytics',
    emoji: '📊',
    color: '#22D3EE',
    gradient: 'from-cyan-600 to-blue-700',
    status: 'active',
    overview:
      'A real-time analytics platform that measures and visualises engineering team productivity — tracking deployment frequency, cycle time, DORA metrics, and AI assistant usage patterns. Provides actionable insights for engineering managers.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'AWS Lambda', 'DynamoDB', 'CloudWatch', 'Recharts', 'GitHub API'],
    keyLearnings: [
      'Integrating multiple data sources into a unified engineering metrics model',
      'Designing real-time dashboards with streaming data from CloudWatch',
      'Implementing DORA metrics (deployment frequency, lead time, MTTR, change failure rate)',
      'Building fair and meaningful productivity measurement frameworks',
    ],
    architecture: [
      { layer: 'Dashboard', components: ['Next.js App', 'Recharts', 'Real-time Updates'] },
      { layer: 'Data Ingestion', components: ['GitHub Webhooks', 'Jira Events', 'CI/CD Events'] },
      { layer: 'Processing', components: ['Lambda Functions', 'SQS Queue', 'Event Processor'] },
      { layer: 'Storage', components: ['DynamoDB', 'CloudWatch Metrics', 'S3 Reports'] },
      { layer: 'Delivery', components: ['API Gateway', 'WebSockets', 'Email Reports'] },
    ],
  },
  {
    id: 'agentic-testing',
    title: 'Agentic Test Automation',
    subtitle: 'AI-Powered Quality Engineering',
    emoji: '🧪',
    color: '#10B981',
    gradient: 'from-emerald-600 to-teal-700',
    status: 'active',
    overview:
      'An AI agent that autonomously generates, executes, and maintains test suites for banking APIs. The agent analyses API contracts, generates comprehensive test cases using LLMs, executes them, and creates bug reports — reducing test authoring time by 70%.',
    tech: ['Python', 'Playwright', 'OpenAI API', 'Jest', 'Node.js', 'GitHub Actions', 'Docker', 'PostgreSQL'],
    keyLearnings: [
      'Building deterministic test generation pipelines from OpenAPI specs',
      'Implementing self-healing test selectors using AI element recognition',
      'Creating feedback loops for agents to learn from test failure patterns',
      'Integrating AI test generation into existing CI/CD pipelines',
    ],
    architecture: [
      { layer: 'Agent', components: ['Test Generator Agent', 'Test Executor', 'Reporter Agent'] },
      { layer: 'Testing', components: ['Playwright', 'Jest', 'API Test Runner'] },
      { layer: 'AI Layer', components: ['OpenAI API', 'Test Synthesis', 'Failure Analysis'] },
      { layer: 'Integration', components: ['GitHub Actions', 'Jira', 'Slack'] },
      { layer: 'Data', components: ['PostgreSQL', 'Test Results DB', 'Coverage Reports'] },
    ],
  },
  {
    id: 'whatsapp-rideshare',
    title: 'WhatsApp Ride Sharing Platform',
    subtitle: 'Conversational Commerce on WhatsApp Business API',
    emoji: '🚗',
    color: '#F59E0B',
    gradient: 'from-amber-600 to-orange-700',
    status: 'completed',
    overview:
      'A full-stack ride-sharing platform built on WhatsApp Business API — enabling users to book, track, and pay for rides entirely through WhatsApp conversations. Integrated with real-time GPS tracking, payment gateways, and driver management systems.',
    tech: ['Node.js', 'WhatsApp Business API', 'React', 'MongoDB', 'Redis', 'Socket.io', 'Stripe', 'Google Maps API'],
    keyLearnings: [
      'Designing conversational UX flows within WhatsApp message templates',
      'Implementing real-time location tracking with Socket.io and Redis pub/sub',
      'Building idempotent payment processing with webhook reliability',
      'Handling high-concurrency ride matching with Redis sorted sets',
    ],
    architecture: [
      { layer: 'Interface', components: ['WhatsApp Business API', 'Webhook Handler', 'Message Templates'] },
      { layer: 'Backend', components: ['Node.js API', 'Socket.io', 'Redis Queue'] },
      { layer: 'Services', components: ['Matching Engine', 'Payment Service', 'Notification Service'] },
      { layer: 'Maps', components: ['Google Maps API', 'Geocoding', 'Route Calculation'] },
      { layer: 'Data', components: ['MongoDB', 'Redis Cache', 'Stripe Payments'] },
    ],
  },
];
