// src/data/journey.ts

export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  company?: string;
  location?: string;
  icon: string;
  color: string;
  highlights: string[];
  tech: string[];
  description: string;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'education',
    year: '2018–2022',
    title: 'Engineering Foundation',
    company: 'Bachelor of Technology',
    location: 'India',
    icon: '🎓',
    color: '#6366F1',
    description:
      'Built the foundational knowledge in computer science, data structures, algorithms, and software engineering principles that power every system I build today.',
    highlights: [
      'Mastered Data Structures & Algorithms',
      'Built first full-stack web applications',
      'Explored databases, networking, and OS fundamentals',
      'Contributed to open-source projects',
    ],
    tech: ['C', 'C++', 'Java', 'Python', 'SQL', 'HTML/CSS', 'JavaScript'],
  },
  {
    id: 'cognizant',
    year: '2022–2023',
    title: 'Enterprise Software Engineering',
    company: 'Cognizant',
    location: 'India',
    icon: '🏗️',
    color: '#22D3EE',
    description:
      'Entered enterprise software development building scalable .NET applications. Worked on microservices, REST APIs, and CI/CD pipelines for large-scale enterprise clients.',
    highlights: [
      'Developed RESTful APIs with .NET Core and C#',
      'Implemented microservices with Docker and CI/CD',
      'Built and maintained SQL Server databases',
      'Collaborated in Agile teams with cross-functional stakeholders',
    ],
    tech: ['.NET Core', 'C#', 'SQL Server', 'Docker', 'Azure DevOps', 'REST APIs', 'Agile'],
  },
  {
    id: 'cba',
    year: '2023–Present',
    title: 'Digital Banking Platform Engineering',
    company: 'CBA India',
    location: 'Bangalore, India',
    icon: '🏦',
    color: '#F59E0B',
    description:
      'Building next-generation digital banking systems powering millions of transactions. Architecting cloud-native solutions on AWS, developing Node.js and Next.js applications, and leading AI integration efforts.',
    highlights: [
      'Built Home Loan digital platform serving thousands of customers',
      'Architected AWS cloud infrastructure (ECS, Lambda, DynamoDB)',
      'Developed Node.js microservices and Next.js frontends',
      'Led AI agent integration for developer productivity',
      'Implemented secure banking APIs with Cognito and API Gateway',
    ],
    tech: ['Node.js', 'Next.js', 'AWS', 'TypeScript', 'DynamoDB', 'Lambda', 'React', 'Docker'],
  },
  {
    id: 'cloud',
    year: '2023–Present',
    title: 'Cloud Architecture & AWS Engineering',
    icon: '☁️',
    color: '#10B981',
    description:
      'Deep-diving into AWS cloud architecture, designing and deploying scalable, secure, and cost-optimised cloud infrastructure for banking-grade applications.',
    highlights: [
      'Designed ECS-based containerised microservices architectures',
      'Implemented serverless workflows with AWS Lambda and Step Functions',
      'Built event-driven systems with SQS, SNS, and EventBridge',
      'Configured Cognito for secure user authentication',
      'Optimised DynamoDB data modelling for high-throughput banking workloads',
    ],
    tech: ['AWS ECS', 'Lambda', 'DynamoDB', 'S3', 'Cognito', 'API Gateway', 'CloudFormation', 'SQS'],
  },
  {
    id: 'ai',
    year: '2024–Present',
    title: 'AI Agent Engineering',
    icon: '🤖',
    color: '#A855F7',
    description:
      'Pioneering AI-native engineering practices — building intelligent agents with Claude Code and OpenAI Codex that accelerate software delivery and automate complex developer workflows.',
    highlights: [
      'Built multi-agent systems for automated code review and testing',
      'Integrated Claude Code for AI-assisted development workflows',
      'Developed OpenAI Codex pipelines for code generation',
      'Created agentic test automation frameworks',
      'Built developer intelligence platforms measuring AI productivity',
    ],
    tech: ['Claude Code', 'OpenAI Codex', 'Python', 'LangChain', 'AI Agents', 'Vector DBs', 'Prompt Engineering'],
  },
  {
    id: 'future',
    year: '2025+',
    title: 'Future Destination',
    icon: '🚀',
    color: '#EC4899',
    description:
      'The road ahead — building AI-native platforms, architecting multi-agent systems at scale, and shaping the future of platform engineering for the next generation of digital products.',
    highlights: [
      'AI-Native Engineering at scale',
      'Multi-Agent System Architecture',
      'Platform Engineering & Developer Experience',
      'Cloud-Native Distributed Systems',
    ],
    tech: ['AI Systems', 'Platform Engineering', 'Multi-Agent Frameworks', 'Cloud Architecture'],
  },
];
