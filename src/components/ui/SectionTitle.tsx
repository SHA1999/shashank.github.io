// src/components/ui/SectionTitle.tsx
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  glowColor?: string;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = false,
  glowColor = '#6366F1',
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${centered ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <span
          className="inline-block text-xs font-mono font-semibold tracking-[0.2em] uppercase mb-3 px-3 py-1 rounded-full border"
          style={{
            color: glowColor,
            borderColor: `${glowColor}40`,
            backgroundColor: `${glowColor}10`,
          }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
