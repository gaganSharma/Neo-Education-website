'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FloatingCapsuleProps {
  icon: LucideIcon;
  value: string;
  label: string;
  index: number;
}

export default function FloatingCapsule({ icon: Icon, value, label, index }: FloatingCapsuleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        boxShadow: '0 20px 40px rgba(0, 224, 255, 0.4)'
      }}
      transition={{ 
        delay: index * 0.1,
        duration: 0.6,
        type: 'spring',
        stiffness: 100
      }}
      className="relative group"
    >
      <div className="glass-panel neon-border rounded-2xl p-6 text-center transform-gpu perspective-1000 hover:neon-glow transition-all duration-300">
        {/* Floating Background Element */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-neon-cyan/30 rounded-full floating-shape"></div>
        
        {/* Icon */}
        <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        {/* Value */}
        <div className="font-sora font-bold text-3xl text-deep-space mb-2 glow-pulse">
          {value}
        </div>
        
        {/* Label */}
        <div className="font-jetbrains text-sm text-electric-blue uppercase tracking-wider">
          {label}
        </div>

        {/* Hover Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-electric-blue/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </motion.div>
  );
}