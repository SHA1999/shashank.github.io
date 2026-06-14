// src/components/ui/GlowButton.tsx
import { motion } from 'framer-motion';
import React from 'react';

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  glowColor?: string;
  className?: string;
  external?: boolean;
}

export default function GlowButton({
  children,
  onClick,
  href,
  variant = 'primary',
  glowColor = '#6366F1',
  className = '',
  external = false,
}: GlowButtonProps) {
  const baseClasses =
    'relative inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden group';

  const variantClasses = {
    primary: 'text-white border border-transparent',
    secondary: 'text-white border',
    ghost: 'text-slate-300 border border-slate-700 hover:border-slate-500',
  };

  const style =
    variant === 'primary'
      ? { backgroundColor: glowColor, boxShadow: `0 0 20px ${glowColor}50` }
      : variant === 'secondary'
      ? { borderColor: `${glowColor}50`, color: glowColor }
      : {};

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: `${glowColor}dd`, boxShadow: `0 0 40px ${glowColor}80` }}
        />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        style={style}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
    >
      {content}
    </motion.button>
  );
}
