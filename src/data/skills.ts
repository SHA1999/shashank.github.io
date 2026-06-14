// src/data/skills.ts

export interface Skill {
  name: string;
  icon: string;
  category: 'Backend' | 'Frontend' | 'Cloud' | 'AI' | 'Databases' | 'DevOps';
  level: 'Expert' | 'Advanced' | 'Intermediate';
  color: string;
}

export const skills: Skill[] = [
  // Backend
  { name: 'Node.js', icon: '🟢', category: 'Backend', level: 'Expert', color: '#22C55E' },
  { name: 'TypeScript', icon: '🔷', category: 'Backend', level: 'Expert', color: '#3B82F6' },
  { name: 'C# / .NET', icon: '🔵', category: 'Backend', level: 'Advanced', color: '#6366F1' },
  { name: 'Python', icon: '🐍', category: 'Backend', level: 'Advanced', color: '#EAB308' },
  { name: 'REST APIs', icon: '🔗', category: 'Backend', level: 'Expert', color: '#10B981' },
  { name: 'GraphQL', icon: '⬡', category: 'Backend', level: 'Intermediate', color: '#E535AB' },
  { name: 'NestJS', icon: '🪺', category: 'Backend', level: 'Advanced', color: '#E0234E' },
  { name: 'Express.js', icon: '⚡', category: 'Backend', level: 'Expert', color: '#9CA3AF' },

  // Frontend
  { name: 'React', icon: '⚛️', category: 'Frontend', level: 'Expert', color: '#22D3EE' },
  { name: 'Next.js', icon: '▲', category: 'Frontend', level: 'Expert', color: '#E5E7EB' },
  { name: 'Tailwind CSS', icon: '🎨', category: 'Frontend', level: 'Expert', color: '#38BDF8' },
  { name: 'Framer Motion', icon: '🎭', category: 'Frontend', level: 'Advanced', color: '#8B5CF6' },
  { name: 'HTML5 / CSS3', icon: '🌐', category: 'Frontend', level: 'Expert', color: '#F97316' },
  { name: 'Vite', icon: '⚡', category: 'Frontend', level: 'Advanced', color: '#646CFF' },

  // Cloud
  { name: 'AWS ECS', icon: '🐳', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },
  { name: 'AWS Lambda', icon: '⚡', category: 'Cloud', level: 'Expert', color: '#F59E0B' },
  { name: 'API Gateway', icon: '🚪', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },
  { name: 'AWS Cognito', icon: '🔐', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },
  { name: 'S3', icon: '🪣', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },
  { name: 'CloudFormation', icon: '📋', category: 'Cloud', level: 'Intermediate', color: '#F59E0B' },
  { name: 'CloudWatch', icon: '📊', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },
  { name: 'SQS / SNS', icon: '📨', category: 'Cloud', level: 'Advanced', color: '#F59E0B' },

  // AI
  { name: 'Claude Code', icon: '🤖', category: 'AI', level: 'Expert', color: '#A855F7' },
  { name: 'OpenAI Codex', icon: '🧠', category: 'AI', level: 'Advanced', color: '#A855F7' },
  { name: 'AI Agents', icon: '🦾', category: 'AI', level: 'Advanced', color: '#A855F7' },
  { name: 'LangChain', icon: '🔗', category: 'AI', level: 'Intermediate', color: '#A855F7' },
  { name: 'Prompt Engineering', icon: '✍️', category: 'AI', level: 'Advanced', color: '#A855F7' },
  { name: 'Vector DBs', icon: '📐', category: 'AI', level: 'Intermediate', color: '#A855F7' },

  // Databases
  { name: 'DynamoDB', icon: '🗄️', category: 'Databases', level: 'Expert', color: '#22D3EE' },
  { name: 'PostgreSQL', icon: '🐘', category: 'Databases', level: 'Advanced', color: '#336791' },
  { name: 'SQL Server', icon: '💾', category: 'Databases', level: 'Advanced', color: '#CC2927' },
  { name: 'MongoDB', icon: '🍃', category: 'Databases', level: 'Advanced', color: '#4DB33D' },
  { name: 'Redis', icon: '🔴', category: 'Databases', level: 'Advanced', color: '#DC382D' },

  // DevOps
  { name: 'Docker', icon: '🐳', category: 'DevOps', level: 'Advanced', color: '#2496ED' },
  { name: 'GitHub Actions', icon: '⚙️', category: 'DevOps', level: 'Expert', color: '#9CA3AF' },
  { name: 'CI/CD', icon: '🔄', category: 'DevOps', level: 'Advanced', color: '#10B981' },
  { name: 'Git', icon: '🌿', category: 'DevOps', level: 'Expert', color: '#F05032' },
  { name: 'Terraform', icon: '🏗️', category: 'DevOps', level: 'Intermediate', color: '#7B42BC' },
  { name: 'Nginx', icon: '🌐', category: 'DevOps', level: 'Intermediate', color: '#009639' },
];

export const skillCategories = ['Backend', 'Frontend', 'Cloud', 'AI', 'Databases', 'DevOps'] as const;
export type SkillCategory = typeof skillCategories[number];
