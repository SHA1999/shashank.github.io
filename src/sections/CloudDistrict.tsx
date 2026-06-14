// src/sections/CloudDistrict.tsx
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

const awsServices = [
  {
    icon: '🐳',
    name: 'AWS ECS',
    full: 'Elastic Container Service',
    desc: 'Container orchestration for banking microservices. Deployed and managed Fargate task definitions, service auto-scaling, and blue-green deployments.',
    color: '#F59E0B',
  },
  {
    icon: '⚡',
    name: 'AWS Lambda',
    full: 'Serverless Functions',
    desc: 'Event-driven compute for lightweight processing, webhooks, and scheduled jobs. Integrated with API Gateway, SQS, and DynamoDB Streams.',
    color: '#F59E0B',
  },
  {
    icon: '🗄️',
    name: 'DynamoDB',
    full: 'NoSQL Database',
    desc: 'Single-table design patterns for high-throughput banking data. Optimised access patterns, GSIs, and DynamoDB Streams for event-driven architectures.',
    color: '#22D3EE',
  },
  {
    icon: '🔐',
    name: 'AWS Cognito',
    full: 'Identity & Access',
    desc: 'Secure user authentication and authorisation for banking applications. Configured user pools, identity pools, and OAuth flows for multi-tenant banking.',
    color: '#10B981',
  },
  {
    icon: '🪣',
    name: 'Amazon S3',
    full: 'Object Storage',
    desc: 'Secure document storage for banking artefacts, loan documents, and static assets. Configured lifecycle policies, bucket policies, and presigned URLs.',
    color: '#F59E0B',
  },
  {
    icon: '🚪',
    name: 'API Gateway',
    full: 'Managed API Layer',
    desc: 'REST and WebSocket APIs for banking services. Configured throttling, caching, request validation, and Lambda authorisers for secure access.',
    color: '#A855F7',
  },
  {
    icon: '📨',
    name: 'SQS / SNS',
    full: 'Messaging & Events',
    desc: 'Asynchronous event-driven communication between microservices. Dead-letter queues, FIFO ordering, and fan-out patterns for reliable message delivery.',
    color: '#EC4899',
  },
  {
    icon: '📊',
    name: 'CloudWatch',
    full: 'Monitoring & Logs',
    desc: 'Centralised observability for banking systems. Custom dashboards, metric alarms, structured logging, and distributed tracing with X-Ray.',
    color: '#6366F1',
  },
];

export default function CloudDistrict() {
  return (
    <section id="cloud" className="highway-section relative overflow-hidden">
      {/* Cloud-themed background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #F59E0B40, transparent)' }}
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 20% 30%, rgba(245,158,11,0.08) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(34,211,238,0.06) 0%, transparent 50%)
            `,
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245,158,11,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245,158,11,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="section-container relative z-10">
        <SectionTitle
          eyebrow="☁️ Cloud District"
          title="AWS Cloud Engineering"
          subtitle="The infrastructure backbone of digital banking — architected for scale, security, and resilience on AWS."
          glowColor="#F59E0B"
        />

        {/* AWS badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-10 px-5 py-3 rounded-xl border border-amber-500/20 bg-amber-500/5"
        >
          <span className="text-2xl">☁️</span>
          <div>
            <p className="font-display font-bold text-white text-sm">Amazon Web Services</p>
            <p className="text-xs text-amber-400/70 font-mono">Cloud-Native Architecture · Banking Grade</p>
          </div>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {awsServices.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-card p-5 group cursor-default transition-all duration-300"
              style={{ borderColor: 'transparent' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${service.color}30`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 10px 30px rgba(0,0,0,0.3), 0 0 20px ${service.color}15`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'transparent';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '';
              }}
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-4 transition-all duration-300"
                style={{ backgroundColor: `${service.color}15` }}
              >
                {service.icon}
              </div>

              {/* Names */}
              <h3 className="font-display font-bold text-white text-sm mb-0.5">{service.name}</h3>
              <p className="text-xs font-mono mb-3" style={{ color: service.color }}>
                {service.full}
              </p>

              {/* Description */}
              <p className="text-slate-500 text-xs leading-relaxed group-hover:text-slate-400 transition-colors">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Architecture summary bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-5 glass-card border-amber-500/10 flex flex-wrap items-center gap-6"
        >
          <div className="text-amber-400 font-mono text-xs font-semibold uppercase tracking-wider">
            Architecture Principles
          </div>
          {[
            'Event-Driven',
            'Serverless-First',
            'Zero-Trust Security',
            'Auto-Scaling',
            'Multi-AZ',
            'IaC with CloudFormation',
          ].map((principle) => (
            <span key={principle} className="tech-badge text-amber-400/70 border-amber-500/15">
              {principle}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
