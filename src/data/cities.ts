// src/data/cities.ts

export interface TechCity {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  color: string;
  gradient: string;
  technologies: { name: string; level: number }[];
  yearsActive: string;
  highlight: string;
}

export const techCities: TechCity[] = [
  {
    id: 'dotnet',
    name: '.NET City',
    emoji: '🔷',
    tagline: 'Enterprise-Grade Backend',
    description:
      'The city where enterprise systems are born. Built with C# and .NET Core, powering high-throughput APIs, microservices, and mission-critical backend systems.',
    color: '#6366F1',
    gradient: 'from-indigo-600/20 to-purple-600/10',
    yearsActive: '2022–2023',
    highlight: 'RESTful APIs at enterprise scale',
    technologies: [
      { name: 'C#', level: 85 },
      { name: '.NET Core', level: 85 },
      { name: 'ASP.NET', level: 80 },
      { name: 'Entity Framework', level: 75 },
      { name: 'SQL Server', level: 80 },
    ],
  },
  {
    id: 'nodejs',
    name: 'Node.js City',
    emoji: '🟢',
    tagline: 'High-Performance APIs & Services',
    description:
      'The city of speed. Node.js powers the real-time microservices, event-driven architectures, and high-throughput APIs that serve digital banking customers.',
    color: '#22C55E',
    gradient: 'from-green-600/20 to-emerald-600/10',
    yearsActive: '2023–Present',
    highlight: 'Banking microservices at scale',
    technologies: [
      { name: 'Node.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Express', level: 85 },
      { name: 'NestJS', level: 75 },
      { name: 'REST/GraphQL', level: 82 },
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js City',
    emoji: '⚡',
    tagline: 'Full-Stack Web Experiences',
    description:
      'Where frontend meets backend. Next.js powers the customer-facing digital banking portals, SSR-optimised dashboards, and developer productivity tools.',
    color: '#E5E7EB',
    gradient: 'from-gray-400/20 to-slate-600/10',
    yearsActive: '2023–Present',
    highlight: 'Digital banking portals',
    technologies: [
      { name: 'Next.js', level: 88 },
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Vercel/AWS', level: 80 },
    ],
  },
  {
    id: 'aws',
    name: 'AWS City',
    emoji: '🏙️',
    tagline: 'Cloud-Native Infrastructure',
    description:
      'The cloud capital. AWS powers the entire infrastructure backbone — from containerised microservices on ECS to serverless Lambda functions and event-driven pipelines.',
    color: '#F59E0B',
    gradient: 'from-amber-600/20 to-orange-600/10',
    yearsActive: '2023–Present',
    highlight: 'Banking-grade cloud infrastructure',
    technologies: [
      { name: 'ECS / Fargate', level: 85 },
      { name: 'Lambda', level: 88 },
      { name: 'DynamoDB', level: 85 },
      { name: 'API Gateway', level: 85 },
      { name: 'Cognito', level: 80 },
    ],
  },
  {
    id: 'ai',
    name: 'AI Agent City',
    emoji: '🤖',
    tagline: 'Intelligent Automation Systems',
    description:
      'The frontier city. Building AI agents that think, plan, and execute — from automated code review agents to multi-step agentic workflows that redefine developer productivity.',
    color: '#A855F7',
    gradient: 'from-purple-600/20 to-pink-600/10',
    yearsActive: '2024–Present',
    highlight: 'Multi-agent developer systems',
    technologies: [
      { name: 'Claude Code', level: 88 },
      { name: 'OpenAI Codex', level: 82 },
      { name: 'LangChain', level: 78 },
      { name: 'Python', level: 85 },
      { name: 'Vector DBs', level: 72 },
    ],
  },
];
