'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-soft-frost to-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 left-20 w-64 h-64 bg-neon-cyan/20 rounded-full floating-shape"
        ></motion.div>
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 right-20 w-48 h-48 bg-electric-blue/20 rounded-full floating-shape"
          style={{ animationDelay: '2s' }}
        ></motion.div>
        <motion.div
          style={{ y: y1 }}
          className="absolute top-1/2 left-10 w-32 h-32 bg-neon-cyan/30 rounded-full floating-shape"
          style={{ animationDelay: '4s' }}
        ></motion.div>
        
        {/* Light Streaks */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent light-streak"></div>
        <div 
          className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent light-streak"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center space-x-2 glass-panel neon-glow rounded-full px-6 py-3 mb-8"
        >
          <Sparkles className="w-4 h-4 text-neon-cyan" />
          <span className="font-jetbrains text-sm text-deep-space">Lorem Ipsum Education • Since 1998</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-sora font-bold text-5xl md:text-7xl lg:text-8xl text-deep-space mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-electric-blue via-neon-cyan to-electric-blue bg-clip-text text-transparent glow-pulse">
            Future
          </span>
          <br />
          <span>Education</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-inter text-xl md:text-2xl text-deep-space/80 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
          ut labore et dolore magna aliqua. Futuristic learning environment.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow group"
          >
            <span>Lorem Explore</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="glass-panel border-electric-blue text-electric-blue hover:bg-electric-blue/10 font-sora font-semibold px-8 py-6 rounded-xl group"
          >
            <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            <span>Dolor Watch Tour</span>
          </Button>
        </motion.div>

        {/* Floating Quick Nav */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-4"
        >
          {['Lorem Campus', 'Dolor Programs', 'Consectetur Admissions', 'Adipiscing Research'].map((item, index) => (
            <motion.a
              key={item}
              href="#"
              whileHover={{ scale: 1.05, y: -2 }}
              className="glass-panel rounded-full px-6 py-3 font-inter text-sm text-deep-space hover:text-electric-blue hover:neon-glow transition-all duration-300"
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-electric-blue rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            className="w-1 h-3 bg-electric-blue rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}