// src/sections/Skills.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import { skills, skillCategories, type SkillCategory } from '../data/skills';

const categoryColors: Record<SkillCategory, string> = {
  Backend: '#22C55E',
  Frontend: '#22D3EE',
  Cloud: '#F59E0B',
  AI: '#A855F7',
  Databases: '#6366F1',
  DevOps: '#EC4899',
};

const levelDots = { Expert: 3, Advanced: 2, Intermediate: 1 };

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All');

  const filtered = activeCategory === 'All' ? skills : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="highway-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="🔧 Toolkit"
          title="Skills & Technologies"
          subtitle="The full toolkit. Every badge represents hours of real-world problem solving, not just documentation reads."
          glowColor="#22D3EE"
          centered
        />

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(['All', ...skillCategories] as const).map((cat) => {
            const isActive = activeCategory === cat;
            const color = cat === 'All' ? '#9CA3AF' : categoryColors[cat as SkillCategory];
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat as SkillCategory | 'All')}
                className="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border"
                style={{
                  color: isActive ? 'white' : color,
                  borderColor: isActive ? color : `${color}30`,
                  backgroundColor: isActive ? color : `${color}08`,
                }}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Skills grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => {
              const dots = levelDots[skill.level];
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="glass-card p-4 flex flex-col items-center text-center gap-2 cursor-default group"
                  style={{ borderColor: `${skill.color}15` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${skill.color}40`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 20px rgba(0,0,0,0.3), 0 0 15px ${skill.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = `${skill.color}15`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '';
                  }}
                >
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="text-xs font-semibold text-slate-300 leading-tight">{skill.name}</span>

                  {/* Level dots */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((d) => (
                      <div
                        key={d}
                        className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                        style={{
                          backgroundColor: d <= dots ? skill.color : `${skill.color}25`,
                        }}
                      />
                    ))}
                  </div>

                  {/* Tooltip */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                    <span
                      className="text-xs font-mono px-2 py-1 rounded whitespace-nowrap"
                      style={{ backgroundColor: skill.color, color: 'white' }}
                    >
                      {skill.level}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
