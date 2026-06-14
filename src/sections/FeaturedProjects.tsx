// src/sections/FeaturedProjects.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { projects } from '../data/projects';

const statusConfig = {
  production: { label: 'Production', color: '#10B981' },
  active: { label: 'Active', color: '#6366F1' },
  completed: { label: 'Completed', color: '#9CA3AF' },
};

export default function FeaturedProjects() {
  const [expandedArch, setExpandedArch] = useState<string | null>(null);

  return (
    <section id="projects" className="highway-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="🏗️ Project Portfolio"
          title="Featured Projects"
          subtitle="Engineering systems that ship. Each project represents a chapter of real-world problem-solving and architectural decision-making."
          glowColor="#6366F1"
        />

        <div className="space-y-6">
          {projects.map((project, index) => {
            const isArchExpanded = expandedArch === project.id;
            const status = statusConfig[project.status];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card overflow-hidden"
                style={{ borderColor: `${project.color}15` }}
              >
                {/* Top gradient bar */}
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start gap-4 mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ backgroundColor: `${project.color}15`, border: `1px solid ${project.color}25` }}
                    >
                      {project.emoji}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h3 className="font-display font-bold text-white text-xl">{project.title}</h3>
                        <span
                          className="text-xs font-mono px-2.5 py-1 rounded-full"
                          style={{ color: status.color, backgroundColor: `${status.color}15` }}
                        >
                          ● {status.label}
                        </span>
                      </div>
                      <p className="text-sm font-medium" style={{ color: project.color }}>
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.overview}</p>

                  {/* Tech stack */}
                  <div className="mb-6">
                    <p className="text-xs font-mono font-semibold text-slate-600 uppercase tracking-wider mb-2.5">
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="tech-badge"
                          style={{ color: `${project.color}cc`, borderColor: `${project.color}20` }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Learnings */}
                  <div className="mb-6">
                    <p className="text-xs font-mono font-semibold text-slate-600 uppercase tracking-wider mb-2.5">
                      Key Learnings
                    </p>
                    <div className="grid md:grid-cols-2 gap-1.5">
                      {project.keyLearnings.map((learning, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                          <span style={{ color: project.color }} className="flex-shrink-0 mt-0.5">▸</span>
                          {learning}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Architecture toggle */}
                  <button
                    onClick={() => setExpandedArch(isArchExpanded ? null : project.id)}
                    className="flex items-center gap-2 text-xs font-mono font-semibold py-2.5 px-4 rounded-lg border transition-all duration-200"
                    style={{
                      color: project.color,
                      borderColor: `${project.color}25`,
                      backgroundColor: isArchExpanded ? `${project.color}10` : 'transparent',
                    }}
                  >
                    <span>Architecture Overview</span>
                    <motion.span animate={{ rotate: isArchExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={12} />
                    </motion.span>
                  </button>

                  {/* Architecture diagram */}
                  <AnimatePresence>
                    {isArchExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <p className="text-xs font-mono font-semibold text-slate-600 uppercase tracking-wider mb-4">
                            System Architecture
                          </p>
                          <div className="flex flex-wrap gap-3 items-start">
                            {project.architecture.map((layer, li) => (
                              <div key={layer.layer} className="flex items-start gap-2">
                                {li > 0 && (
                                  <div className="flex items-center self-center text-slate-600">
                                    <ExternalLink size={10} className="rotate-180" />
                                  </div>
                                )}
                                <div
                                  className="rounded-lg p-3 min-w-[120px]"
                                  style={{ backgroundColor: `${project.color}08`, border: `1px solid ${project.color}20` }}
                                >
                                  <p
                                    className="text-xs font-mono font-bold mb-2 uppercase tracking-wider"
                                    style={{ color: project.color }}
                                  >
                                    {layer.layer}
                                  </p>
                                  <div className="space-y-1">
                                    {layer.components.map((c) => (
                                      <p key={c} className="text-xs text-slate-500">
                                        {c}
                                      </p>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
