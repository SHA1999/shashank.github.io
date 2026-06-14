// src/sections/AILab.tsx
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

const aiTools = [
  {
    icon: '🤖',
    name: 'Claude Code',
    by: 'Anthropic',
    desc: 'AI-powered coding assistant integrated into development workflows. Used for complex refactoring, architecture decisions, code review, and documentation generation.',
    tags: ['Code Generation', 'Refactoring', 'Documentation', 'Architecture'],
    color: '#A855F7',
    glow: 'rgba(168,85,247,0.3)',
  },
  {
    icon: '🧠',
    name: 'OpenAI Codex',
    by: 'OpenAI',
    desc: 'LLM backbone for automated test generation pipelines, natural language to code workflows, and developer productivity automation systems.',
    tags: ['Test Generation', 'NL-to-Code', 'Automation', 'Pipelines'],
    color: '#10B981',
    glow: 'rgba(16,185,129,0.3)',
  },
  {
    icon: '🦾',
    name: 'AI Agents',
    by: 'Multi-Agent Systems',
    desc: 'Autonomous software agents with planning, memory, and tool-use capabilities. Built orchestrators that coordinate specialised sub-agents for complex engineering tasks.',
    tags: ['Planning', 'Tool Use', 'Memory', 'Orchestration'],
    color: '#22D3EE',
    glow: 'rgba(34,211,238,0.3)',
  },
  {
    icon: '🔄',
    name: 'Agentic Workflows',
    by: 'LangChain · Custom',
    desc: 'End-to-end automated workflows where agents handle multi-step tasks — from requirement parsing to code generation, review, testing, and deployment.',
    tags: ['Multi-Step', 'LangChain', 'Automation', 'CI/CD'],
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.3)',
  },
  {
    icon: '📈',
    name: 'Dev Productivity',
    by: 'Intelligence Systems',
    desc: 'AI-powered systems that measure, analyse, and improve engineering team productivity. DORA metrics, code quality analysis, and AI usage impact measurement.',
    tags: ['DORA Metrics', 'Analytics', 'Insights', 'Dashboards'],
    color: '#EC4899',
    glow: 'rgba(236,72,153,0.3)',
  },
];

export default function AILab() {
  return (
    <section id="ai-lab" className="highway-section relative overflow-hidden">
      {/* Futuristic background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="circuit-bg absolute inset-0 opacity-50" />
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.12) 0%, transparent 60%),
              radial-gradient(ellipse at 0% 100%, rgba(34,211,238,0.08) 0%, transparent 50%)
            `,
          }}
        />
        {/* Scan line */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)' }}
            animate={{ top: ['0%', '100%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </div>

      <div className="section-container relative z-10">
        <SectionTitle
          eyebrow="🧬 AI Lab"
          title="Artificial Intelligence Lab"
          subtitle="The frontier district. Where intelligent agents are born, trained, and deployed to reshape the way engineers work."
          glowColor="#A855F7"
        />

        {/* Lab grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiTools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 relative overflow-hidden group"
              style={{ borderColor: `${tool.color}15` }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 30px ${tool.glow}`;
                (e.currentTarget as HTMLDivElement).style.borderColor = `${tool.color}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = '';
                (e.currentTarget as HTMLDivElement).style.borderColor = `${tool.color}15`;
              }}
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)` }}
              />

              {/* Icon + name */}
              <div className="flex items-start gap-4 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{
                    background: `${tool.color}15`,
                    border: `1px solid ${tool.color}25`,
                    boxShadow: `0 0 15px ${tool.glow}`,
                  }}
                >
                  {tool.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">{tool.name}</h3>
                  <p className="text-xs font-mono" style={{ color: tool.color }}>
                    {tool.by}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{tool.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2 py-0.5 rounded"
                    style={{ color: `${tool.color}cc`, backgroundColor: `${tool.color}10`, border: `1px solid ${tool.color}15` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Future AI card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: aiTools.length * 0.1 }}
            className="glass-card p-6 flex flex-col items-center justify-center text-center"
            style={{ border: '1px dashed rgba(168,85,247,0.2)', minHeight: '200px' }}
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl mb-3"
            >
              🔬
            </motion.div>
            <h3 className="font-display font-bold text-slate-500 mb-2">Experiments in Progress</h3>
            <p className="text-slate-600 text-xs font-mono">
              Constantly exploring new frontiers in AI engineering
            </p>
          </motion.div>
        </div>

        {/* Philosophy quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-500 font-mono text-sm italic">
            "The goal isn't to replace engineers with AI — it's to build AI systems that make engineers{' '}
            <span className="text-brand-purple">10x more powerful</span>."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
