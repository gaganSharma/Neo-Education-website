'use client';

import { motion } from 'framer-motion';
import { timelineEvents } from '@/data/placeholderData';

export default function AnimatedTimeline() {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Central Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-electric-blue via-neon-cyan to-electric-blue"></div>

      <div className="space-y-16">
        {timelineEvents.map((event, index) => (
          <motion.div
            key={event.year}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`relative flex items-center ${
              index % 2 === 0 ? 'justify-start' : 'justify-end'
            }`}
          >
            {/* Timeline Node */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full border-4 border-white glow-pulse z-10"></div>

            {/* Content */}
            <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
              <div className="glass-panel neon-border rounded-2xl p-6 hover:neon-glow transition-all duration-300">
                <div className="font-jetbrains text-2xl font-bold text-neon-cyan mb-2">
                  {event.year}
                </div>
                <h3 className="font-sora text-xl font-bold text-deep-space mb-3">
                  {event.title}
                </h3>
                <p className="font-inter text-deep-space/80 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}