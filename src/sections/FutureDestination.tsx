// src/sections/FutureDestination.tsx
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

const futureGoals = [
  {
    icon: '🧬',
    title: 'AI-Native Engineering',
    description:
      'Building software systems where AI is a first-class citizen — not a tool bolted on, but woven into every layer of the engineering process.',
    tags: ['Multi-Agent', 'LLM Integration', 'AI-First Design'],
    color: '#A855F7',
  },
  {
    icon: '🕸️',
    title: 'Multi-Agent Systems',
    description:
      'Architecting large-scale multi-agent systems where specialised agents collaborate, self-coordinate, and handle complex real-world software engineering tasks autonomously.',
    tags: ['Agent Orchestration', 'Planning', 'Coordination'],
    color: '#22D3EE',
  },
  {
    icon: '☁️',
    title: 'Cloud Architecture',
    description:
      'Designing distributed cloud systems at scale — multi-region, fault-tolerant, and capable of handling millions of banking transactions with zero downtime.',
    tags: ['Multi-Region', 'FinTech Scale', 'Resilience'],
    color: '#F59E0B',
  },
  {
    icon: '🚀',
    title: 'Platform Engineering',
    description:
      'Building internal developer platforms (IDPs) that give engineering teams superpowers — golden paths, self-service infrastructure, and AI-enhanced developer experience.',
    tags: ['IDP', 'DevEx', 'Golden Paths'],
    color: '#10B981',
  },
];

export default function FutureDestination() {
  return (
    <section id="future" className="highway-section relative overflow-hidden">
      {/* Sky gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to bottom, 
              #080B14 0%, 
              #0D0B1F 40%, 
              #0A0F1E 70%, 
              #080B14 100%
            )
          `,
        }}
      />

      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 60}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Road to horizon */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 200" className="w-full h-full" preserveAspectRatio="none">
          {/* Sky glow at horizon */}
          <ellipse cx="720" cy="60" rx="400" ry="30" fill="rgba(168,85,247,0.15)" />
          <ellipse cx="720" cy="65" rx="200" ry="15" fill="rgba(168,85,247,0.2)" />

          {/* Road */}
          <path d="M400,200 L720,70 L1040,200 Z" fill="#0F1419" />
          <path d="M400,200 L720,70 L1040,200" fill="none" stroke="#374151" strokeWidth="1" />

          {/* Road center line — perspective dashes */}
          {[0, 1, 2, 3, 4].map((i) => {
            const progress = i / 5;
            const x = 720;
            const y1 = 70 + progress * 130;
            const y2 = 70 + (progress + 0.1) * 130;
            const w = 2 + progress * 8;
            return (
              <motion.rect
                key={i}
                x={x - w / 2}
                y={y1}
                width={w}
                height={y2 - y1}
                fill="rgba(255,255,255,0.12)"
                rx={1}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
            );
          })}

          {/* Horizon light beam */}
          <path
            d="M680,70 L720,20 L760,70 Z"
            fill="url(#horizonGlow)"
            opacity="0.6"
          />
          <defs>
            <radialGradient id="horizonGlow" cx="50%" cy="100%" r="50%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="section-container relative z-10">
        {/* Destination sign */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div
            className="px-8 py-4 rounded-2xl border text-center"
            style={{
              borderColor: '#A855F720',
              background: 'rgba(168,85,247,0.05)',
              boxShadow: '0 0 40px rgba(168,85,247,0.1)',
            }}
          >
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">📍 Next Destination</p>
            <p className="font-display font-bold text-white text-2xl">The Road Ahead</p>
          </div>
        </motion.div>

        <SectionTitle
          eyebrow="🛣️ Future Destination"
          title="Where the Road Leads"
          subtitle="The highway doesn't end here. These are the destinations I'm actively driving toward."
          glowColor="#A855F7"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {futureGoals.map((goal, i) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 card-hover"
              style={{ borderColor: `${goal.color}20` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ backgroundColor: `${goal.color}15`, border: `1px solid ${goal.color}25` }}
                >
                  {goal.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">{goal.title}</h3>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-4">{goal.description}</p>

              <div className="flex flex-wrap gap-2">
                {goal.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-lg"
                    style={{ color: goal.color, backgroundColor: `${goal.color}10`, border: `1px solid ${goal.color}20` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
