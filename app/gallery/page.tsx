'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid, Image as ImageIcon } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LightboxViewer from '@/components/LightboxViewer';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';
import { galleryImages } from '@/data/placeholderData';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['all', 'campus', 'students', 'facilities', 'labs', 'technology'];
  
  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const previousImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            Lorem <span className="text-electric-blue">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Dolor sit amet consectetur adipiscing elit. Explore our campus through immersive visuals and moments.
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center justify-between mb-8"
          >
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Filter className="w-6 h-6 text-electric-blue" />
              <h2 className="font-sora text-2xl font-bold text-deep-space">Filter by Category</h2>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  className={`rounded-full px-6 py-2 font-inter font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-electric-blue to-neon-cyan text-white neon-glow'
                      : 'glass-panel border-electric-blue text-electric-blue hover:bg-electric-blue/10'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel neon-border rounded-2xl p-6 mb-12"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-sora text-lg font-bold text-deep-space">
                    Showing {filteredImages.length} images
                  </h3>
                  <p className="font-jetbrains text-sm text-electric-blue uppercase tracking-wider">
                    {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Grid className="w-5 h-5 text-neon-cyan" />
                <span className="font-inter text-sm text-deep-space/70">Grid View</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <NeonDivider />

      {/* Gallery Grid */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                onClick={() => openLightbox(index)}
                className="relative group cursor-pointer rounded-2xl overflow-hidden glass-panel neon-border hover:neon-glow transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-space/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <p className="font-sora text-white font-semibold mb-1">{image.alt}</p>
                    <p className="font-jetbrains text-neon-cyan text-xs uppercase tracking-wider">
                      {image.category}
                    </p>
                  </div>
                </div>

                {/* Floating Category Badge */}
                <div className="absolute top-4 right-4 glass-panel rounded-full px-3 py-1">
                  <span className="font-jetbrains text-xs text-electric-blue uppercase tracking-wider">
                    {image.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center mx-auto mb-6">
                <ImageIcon className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">No Images Found</h3>
              <p className="font-inter text-deep-space/70 max-w-md mx-auto">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Try selecting a different category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <LightboxViewer
        isOpen={lightboxOpen}
        images={filteredImages}
        currentIndex={currentImageIndex}
        onClose={() => setLightboxOpen(false)}
        onNext={nextImage}
        onPrevious={previousImage}
      />

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}