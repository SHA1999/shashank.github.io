// src/components/ui/RoadDivider.tsx
import { motion } from 'framer-motion';

interface RoadDividerProps {
  label?: string;
  color?: string;
}

export default function RoadDivider({ label, color = '#6366F1' }: RoadDividerProps) {
  return (
    <div className="relative flex flex-col items-center py-8 overflow-hidden">
      {/* Road track */}
      <div className="relative w-1 h-24 flex flex-col items-center gap-2">
        {/* Dashed road line segments */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-0.5 h-5 rounded-full"
            style={{ backgroundColor: color }}
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: [0, 1, 0.6], scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          />
        ))}
      </div>

      {/* Label badge */}
      {label && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-2 px-4 py-1 rounded-full text-xs font-mono font-semibold tracking-wider border"
          style={{
            color,
            borderColor: `${color}40`,
            backgroundColor: `${color}10`,
          }}
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
