// src/sections/TechCities.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import { techCities } from '../data/cities';

export default function TechCities() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="cities" className="highway-section">
      <div className="section-container">
        <SectionTitle
          eyebrow="🏙️ Tech Districts"
          title="Technology Cities"
          subtitle="Every technology I've mastered is a city on this highway. Each city has its own skyline, culture, and purpose."
          glowColor="#22D3EE"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techCities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHovered(city.id)}
              onHoverEnd={() => setHovered(null)}
              whileHover={{ y: -6 }}
              className="glass-card p-6 relative overflow-hidden cursor-default group"
              style={{
                borderColor: hovered === city.id ? `${city.color}40` : undefined,
                boxShadow: hovered === city.id ? `0 20px 40px rgba(0,0,0,0.4), 0 0 30px ${city.color}20` : undefined,
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${city.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              {/* City sign header */}
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${city.color}15`, border: `1px solid ${city.color}25` }}
                  >
                    {city.emoji}
                  </div>
                  <span
                    className="text-xs font-mono px-2 py-1 rounded-md"
                    style={{ color: city.color, backgroundColor: `${city.color}15` }}
                  >
                    {city.yearsActive}
                  </span>
                </div>

                <h3 className="font-display font-bold text-white text-xl mb-1">{city.name}</h3>
                <p className="text-xs font-mono font-semibold mb-3" style={{ color: city.color }}>
                  {city.tagline}
                </p>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">{city.description}</p>

                {/* Highlight badge */}
                <div
                  className="text-xs font-mono mb-5 px-3 py-1.5 rounded-lg inline-block"
                  style={{ backgroundColor: `${city.color}10`, color: city.color, border: `1px solid ${city.color}20` }}
                >
                  ★ {city.highlight}
                </div>

                {/* Skill bars */}
                <div className="space-y-2.5">
                  {city.technologies.map((tech) => (
                    <div key={tech.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-slate-400 font-mono">{tech.name}</span>
                        <span className="text-xs font-mono" style={{ color: city.color }}>
                          {tech.level}%
                        </span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: city.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tech.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Road continues card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: techCities.length * 0.1 }}
            className="glass-card p-6 flex flex-col items-center justify-center text-center min-h-[300px]"
            style={{ border: '1px dashed rgba(255,255,255,0.1)' }}
          >
            <div className="text-4xl mb-3">🛣️</div>
            <h3 className="font-display font-bold text-slate-400 text-lg mb-2">Road Continues...</h3>
            <p className="text-slate-600 text-sm">
              Always exploring new cities on the engineering highway.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
