// src/sections/EngineeringJourney.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Calendar } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { journeyMilestones } from '../data/journey';

export default function EngineeringJourney() {
  const [expanded, setExpanded] = useState<string | null>('cba');

  return (
    <section id="journey" className="highway-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="📍 The Road Travelled"
          title="Engineering Journey"
          subtitle="Every great destination starts with a single commit. Here's the highway I've driven — milestone by milestone."
          glowColor="#6366F1"
        />

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central road line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
            <div className="w-full h-full" style={{ background: 'linear-gradient(to bottom, transparent, #374151 5%, #374151 95%, transparent)' }} />
          </div>

          {journeyMilestones.map((milestone, index) => {
            const isEven = index % 2 === 0;
            const isExpanded = expanded === milestone.id;

            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-start mb-8 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-highway-bg cursor-pointer select-none"
                    style={{
                      backgroundColor: milestone.color,
                      boxShadow: `0 0 20px ${milestone.color}60`,
                    }}
                    onClick={() => setExpanded(isExpanded ? null : milestone.id)}
                  >
                    {milestone.icon}
                  </motion.div>
                </div>

                {/* Card */}
                <div className={`ml-16 md:ml-0 w-full md:w-[calc(50%-2.5rem)] ${isEven ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  {/* Year badge */}
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-md"
                      style={{ color: milestone.color, backgroundColor: `${milestone.color}15` }}
                    >
                      <Calendar size={10} />
                      {milestone.year}
                    </span>
                    {milestone.location && (
                      <span className="text-xs text-slate-600 font-mono flex items-center gap-1">
                        <MapPin size={10} /> {milestone.location}
                      </span>
                    )}
                  </div>

                  {/* Card body */}
                  <div
                    className="glass-card p-5 cursor-pointer card-hover"
                    style={{ borderColor: isExpanded ? `${milestone.color}30` : undefined }}
                    onClick={() => setExpanded(isExpanded ? null : milestone.id)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-display font-bold text-white text-lg leading-tight">
                          {milestone.title}
                        </h3>
                        {milestone.company && (
                          <p className="text-sm font-medium mt-0.5" style={{ color: milestone.color }}>
                            @ {milestone.company}
                          </p>
                        )}
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-slate-500 mt-1 flex-shrink-0"
                      >
                        <ChevronDown size={16} />
                      </motion.div>
                    </div>

                    <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                      {milestone.description}
                    </p>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 pt-4 border-t border-white/5">
                            {/* Highlights */}
                            <p className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2">
                              Key Activities
                            </p>
                            <ul className="space-y-1.5 mb-4">
                              {milestone.highlights.map((h, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                  <span style={{ color: milestone.color }} className="mt-0.5 flex-shrink-0">→</span>
                                  {h}
                                </li>
                              ))}
                            </ul>

                            {/* Tech stack */}
                            <p className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2">
                              Technologies
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {milestone.tech.map((t) => (
                                <span
                                  key={t}
                                  className="tech-badge"
                                  style={{ color: milestone.color, borderColor: `${milestone.color}25` }}
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
