'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, Menu, Home, BookOpen, Users, Camera, Phone, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FloatingQuickNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const quickLinks = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: BookOpen, label: 'About', href: '/about' },
    { icon: Users, label: 'Programs', href: '/digital-learning' },
    { icon: Camera, label: 'Gallery', href: '/gallery' },
    { icon: Zap, label: 'Innovation', href: '/smart-campus' },
    { icon: Phone, label: 'Contact', href: '/contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-8 right-8 z-40 flex flex-col items-end space-y-3">
          {/* Quick Links */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col space-y-2"
              >
                {quickLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ delay: index * 0.05, duration: 0.2 }}
                    whileHover={{ scale: 1.1, x: -5 }}
                    className="glass-panel neon-border rounded-full p-3 group"
                    title={link.label}
                  >
                    <link.icon className="w-5 h-5 text-electric-blue group-hover:text-neon-cyan transition-colors" />
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Menu Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              onClick={() => setIsOpen(!isOpen)}
              className="glass-panel neon-glow rounded-full w-14 h-14 p-0 bg-gradient-to-br from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90"
            >
              <motion.div
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="w-6 h-6 text-white" />
              </motion.div>
            </Button>
          </motion.div>

          {/* Scroll to Top */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={scrollToTop}
              variant="outline"
              className="glass-panel border-electric-blue rounded-full w-12 h-12 p-0 hover:neon-glow"
            >
              <ChevronUp className="w-5 h-5 text-electric-blue" />
            </Button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}