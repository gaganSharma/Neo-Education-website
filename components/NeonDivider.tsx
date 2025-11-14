'use client';

import { motion } from 'framer-motion';

interface NeonDividerProps {
  angle?: number;
  height?: string;
  glowColor?: string;
}

export default function NeonDivider({ 
  angle = 3, 
  height = '60px',
  glowColor = 'neon-cyan'
}: NeonDividerProps) {
  return (
    <div 
      className="relative w-full overflow-hidden"
      style={{ height }}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-${glowColor} to-transparent`}
        style={{
          transform: `skewY(${angle}deg)`,
          transformOrigin: 'center',
          height: '2px',
          top: '50%',
          marginTop: '-1px'
        }}
      />
      
      {/* Glow Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className={`absolute inset-0 bg-gradient-to-r from-transparent via-${glowColor}/30 to-transparent blur-sm`}
        style={{
          transform: `skewY(${angle}deg)`,
          transformOrigin: 'center',
          height: '4px',
          top: '50%',
          marginTop: '-2px'
        }}
      />
    </div>
  );
}