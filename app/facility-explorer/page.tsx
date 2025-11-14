'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Eye, Play, Building2, Users, Zap, BookOpen, Dumbbell } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';
import { facilities } from '@/data/placeholderData';

export default function FacilityExplorer() {
  const [selectedFacility, setSelectedFacility] = useState<any>(null);
  const [virtualTourModal, setVirtualTourModal] = useState(false);
  const [hoveredFacility, setHoveredFacility] = useState<number | null>(null);

  const facilityCategories = [
    {
      name: 'Lorem Academic',
      icon: BookOpen,
      count: 15,
      color: 'from-electric-blue to-neon-cyan',
      facilities: ['Classrooms', 'Libraries', 'Labs', 'Lecture Halls']
    },
    {
      name: 'Dolor Sports',
      icon: Dumbbell,
      count: 8,
      color: 'from-green-500 to-emerald-400',
      facilities: ['Gymnasium', 'Pool', 'Courts', 'Fields']
    },
    {
      name: 'Consectetur Tech',
      icon: Zap,
      count: 12,
      color: 'from-purple-500 to-pink-400',
      facilities: ['Computer Labs', 'Robotics', 'Innovation Hub', 'Maker Space']
    },
    {
      name: 'Adipiscing Common',
      icon: Users,
      count: 10,
      color: 'from-orange-500 to-yellow-400',
      facilities: ['Cafeteria', 'Auditorium', 'Gardens', 'Recreation']
    }
  ];

  const extendedFacilities = [
    ...facilities,
    {
      id: 5,
      name: 'Lorem Innovation Hub',
      description: 'Modern makery space with 3D printers and design tools.',
      position: { x: 15, y: 55 },
      features: ['3D Printing', 'Design Studio', 'Collaboration Space']
    },
    {
      id: 6,
      name: 'Dolor Cafeteria',
      description: 'Spacious dining area with healthy meal options.',
      position: { x: 85, y: 60 },
      features: ['Healthy Menu', 'Seating 400', 'Outdoor Terrace']
    },
    {
      id: 7,
      name: 'Consectetur Garden',
      description: 'Beautiful landscaped areas for relaxation and study.',
      position: { x: 50, y: 15 },
      features: ['Meditation Area', 'Study Nooks', 'Native Plants']
    },
    {
      id: 8,
      name: 'Adipiscing Pool',
      description: 'Olympic-standard swimming pool with modern facilities.',
      position: { x: 20, y: 80 },
      features: ['Olympic Size', 'Diving Board', 'Training Equipment']
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Building Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotateY: [0, 10, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-20 w-32 h-32"
          >
            <Building2 className="w-full h-full text-electric-blue" />
          </motion.div>
          
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{
              scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 15, repeat: Infinity, ease: 'linear' }
            }}
            className="absolute bottom-20 left-20 w-24 h-24"
          >
            <MapPin className="w-full h-full text-neon-cyan" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            <span className="text-electric-blue">Facility</span> Explorer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Explore our world-class facilities through interactive maps and virtual tours.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setVirtualTourModal(true)}
            className="mt-8 glass-panel neon-border rounded-2xl px-8 py-4 font-sora font-semibold text-electric-blue hover:neon-glow transition-all duration-300 inline-flex items-center space-x-2"
          >
            <Play className="w-6 h-6" />
            <span>Start Virtual Tour</span>
          </motion.button>
        </div>
      </section>

      {/* Facility Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Facility <span className="text-neon-cyan">Categories</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilityCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="glass-panel neon-border rounded-3xl p-8 hover:neon-glow transition-all duration-300 group text-center"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="font-sora text-xl font-bold text-deep-space mb-3 group-hover:text-electric-blue transition-colors">
                  {category.name}
                </h3>
                
                <div className="font-jetbrains text-3xl text-neon-cyan font-bold mb-4">
                  {category.count}
                </div>
                
                <div className="space-y-2">
                  {category.facilities.map((facility) => (
                    <div key={facility} className="font-inter text-sm text-deep-space/70">
                      {facility}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Interactive Campus Map */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Interactive <span className="text-electric-blue">Campus Map</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-panel neon-border rounded-3xl p-8 relative overflow-hidden"
          >
            {/* Campus Map */}
            <div className="relative aspect-video bg-gradient-to-br from-electric-blue/10 to-neon-cyan/10 rounded-2xl">
              {/* Grid Background */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full">
                  <pattern id="campusGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1F4FFF" strokeWidth="0.5"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#campusGrid)" />
                </svg>
              </div>

              {/* Facility Hotspots */}
              {extendedFacilities.map((facility, index) => (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.3 }}
                  onHoverStart={() => setHoveredFacility(facility.id)}
                  onHoverEnd={() => setHoveredFacility(null)}
                  onClick={() => setSelectedFacility(facility)}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${facility.position.x}%`, top: `${facility.position.y}%` }}
                >
                  <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full glow-pulse group-hover:neon-glow flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  
                  <AnimatePresence>
                    {hoveredFacility === facility.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: -40, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        className="absolute left-1/2 transform -translate-x-1/2 glass-panel neon-glow rounded-lg p-3 min-w-[200px] z-10"
                      >
                        <h4 className="font-sora font-bold text-deep-space text-sm mb-1">
                          {facility.name}
                        </h4>
                        <p className="font-inter text-deep-space/70 text-xs">
                          {facility.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              {/* Campus Outline */}
              <div className="absolute inset-8 border-2 border-electric-blue/30 rounded-lg"></div>
            </div>

            {/* Map Legend */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
              {facilityCategories.map((category) => (
                <div key={category.name} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 bg-gradient-to-r ${category.color} rounded-full`}></div>
                  <span className="font-inter text-sm text-deep-space/70">{category.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* Featured Facilities */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Featured <span className="text-neon-cyan">Facilities</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Excepteur sint occaecat cupidatat non proident sunt in culpa
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.slice(0, 6).map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedFacility(facility)}
                className="glass-panel neon-border rounded-3xl overflow-hidden cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-electric-blue group-hover:scale-110 transition-transform" />
                </div>
                
                <div className="p-6">
                  <h3 className="font-sora text-xl font-bold text-deep-space mb-3 group-hover:text-electric-blue transition-colors">
                    {facility.name}
                  </h3>
                  <p className="font-inter text-deep-space/70 text-sm leading-relaxed mb-4">
                    {facility.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-sora text-sm font-semibold text-electric-blue uppercase tracking-wider">Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {facility.features.map((feature) => (
                        <span
                          key={feature}
                          className="font-jetbrains text-xs bg-electric-blue/10 text-electric-blue px-3 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={!!selectedFacility}
        onClose={() => setSelectedFacility(null)}
        title={selectedFacility?.name || ''}
        size="lg"
      >
        {selectedFacility && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
                <Building2 className="w-24 h-24 text-electric-blue" />
              </div>
              <div className="space-y-4">
                <h3 className="font-sora text-2xl font-bold text-deep-space">{selectedFacility.name}</h3>
                <p className="font-inter text-deep-space/70 leading-relaxed">
                  {selectedFacility.description}
                </p>
                <div className="space-y-3">
                  <h4 className="font-sora text-lg font-semibold text-electric-blue">Available Features</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedFacility.features.map((feature: string) => (
                      <div key={feature} className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <span className="font-inter text-deep-space/70">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Facility Details</h4>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. This facility provides state-of-the-art amenities and equipment to support our educational mission.
              </p>
            </div>

            <div className="flex justify-center">
              <Button
                className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow"
              >
                <Eye className="w-5 h-5 mr-2" />
                Virtual Tour
              </Button>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={virtualTourModal}
        onClose={() => setVirtualTourModal(false)}
        title="Virtual Campus Tour"
        size="xl"
      >
        <div className="space-y-6">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Play className="w-20 h-20 text-electric-blue mx-auto mb-4" />
              <p className="font-sora text-2xl font-bold text-deep-space mb-2">360° Virtual Experience</p>
              <p className="font-inter text-deep-space/70">Explore our campus from anywhere</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Tour Highlights</h3>
              <div className="space-y-3">
                {[
                  'Lorem Smart Classrooms',
                  'Dolor Innovation Labs',
                  'Consectetur Sports Complex',
                  'Adipiscing Library',
                  'Campus Gardens',
                  'Recreation Areas'
                ].map((highlight) => (
                  <div key={highlight} className="glass-panel rounded-lg p-4 hover:neon-glow transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <Play className="w-5 h-5 text-electric-blue" />
                      <span className="font-inter text-deep-space/70">{highlight}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Tour Features</h3>
              <div className="space-y-3">
                {[
                  { feature: '360° Views', description: 'Full panoramic campus views' },
                  { feature: 'Interactive Hotspots', description: 'Click to learn more about facilities' },
                  { feature: 'Audio Guide', description: 'Professional narration included' },
                  { feature: 'Mobile Friendly', description: 'Works on all devices' }
                ].map((item) => (
                  <div key={item.feature} className="glass-panel rounded-lg p-4">
                    <h4 className="font-sora font-semibold text-deep-space mb-1">{item.feature}</h4>
                    <p className="font-inter text-deep-space/70 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PopupModal>

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}