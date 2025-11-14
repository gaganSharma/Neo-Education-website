'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LightboxViewerProps {
  isOpen: boolean;
  images: Array<{ id: number; src: string; alt: string }>;
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function LightboxViewer({
  isOpen,
  images,
  currentIndex,
  onClose,
  onNext,
  onPrevious
}: LightboxViewerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowLeft') onPrevious();
        if (e.key === 'ArrowRight') onNext();
      };
      
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    }
  }, [isOpen, onClose, onNext, onPrevious]);

  const currentImage = images[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-deep-space/95 backdrop-blur-md"
          />

          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="lg"
            onClick={onPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 glass-panel neon-glow rounded-full w-16 h-16 p-0"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </Button>

          <Button
            variant="ghost"
            size="lg"
            onClick={onNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 glass-panel neon-glow rounded-full w-16 h-16 p-0"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </Button>

          {/* Close Button */}
          <Button
            variant="ghost"
            size="lg"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 glass-panel neon-glow rounded-full w-16 h-16 p-0"
          >
            <X className="w-8 h-8 text-white" />
          </Button>

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            transition={{ 
              type: 'spring', 
              damping: 20, 
              stiffness: 300,
              duration: 0.6 
            }}
            className="relative max-w-7xl max-h-[90vh] mx-4"
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="w-full h-full object-contain rounded-2xl neon-glow"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl p-4">
              <p className="font-sora text-white text-lg font-semibold">{currentImage.alt}</p>
              <p className="font-jetbrains text-neon-cyan text-sm">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </motion.div>

          {/* Thumbnail Navigation */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 max-w-sm overflow-x-auto">
            {images.map((image, index) => (
              <motion.button
                key={image.id}
                onClick={() => {
                  const diff = index - currentIndex;
                  if (diff > 0) {
                    for (let i = 0; i < diff; i++) onNext();
                  } else if (diff < 0) {
                    for (let i = 0; i < Math.abs(diff); i++) onPrevious();
                  }
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex 
                    ? 'border-neon-cyan neon-glow' 
                    : 'border-white/30 hover:border-electric-blue'
                }`}
              >
                <img
                  src={image.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}