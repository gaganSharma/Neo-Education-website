'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Monitor, Brain, Globe, Headphones, Download, Play, Star } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';

export default function DigitalLearning() {
  const [libraryModal, setLibraryModal] = useState(false);
  const [vrModal, setVrModal] = useState(false);
  const [aiTutorModal, setAiTutorModal] = useState(false);

  const learningFeatures = [
    {
      icon: BookOpen,
      title: 'Lorem Digital Library',
      description: 'Comprehensive collection of digital resources, e-books, and academic materials.',
      stats: '50,000+ Resources',
      color: 'from-electric-blue to-neon-cyan'
    },
    {
      icon: Monitor,
      title: 'Dolor Virtual Classrooms',
      description: 'Interactive online learning environments with real-time collaboration.',
      stats: '100+ Active Classes',
      color: 'from-neon-cyan to-electric-blue'
    },
    {
      icon: Brain,
      title: 'Consectetur AI Tutoring',
      description: 'Personalized AI-powered tutoring system for adaptive learning experiences.',
      stats: '24/7 Availability',
      color: 'from-electric-blue to-neon-cyan'
    },
    {
      icon: Globe,
      title: 'Adipiscing VR Learning',
      description: 'Immersive virtual reality experiences for enhanced understanding.',
      stats: '50+ VR Modules',
      color: 'from-neon-cyan to-electric-blue'
    }
  ];

  const eLibraryCategories = [
    { name: 'Lorem Sciences', books: '12,000+', icon: '🔬' },
    { name: 'Dolor Mathematics', books: '8,500+', icon: '📐' },
    { name: 'Consectetur Literature', books: '15,000+', icon: '📚' },
    { name: 'Adipiscing History', books: '9,200+', icon: '🏛️' },
    { name: 'Technology', books: '11,800+', icon: '💻' },
    { name: 'Arts & Music', books: '6,700+', icon: '🎨' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Learning Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-20 right-20 w-28 h-28"
          >
            <BookOpen className="w-full h-full text-electric-blue" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -30, 0],
              x: [0, 20, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-20 left-20 w-24 h-24"
          >
            <Brain className="w-full h-full text-neon-cyan" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            <span className="text-electric-blue">Digital</span> Learning Hub
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Experience the future of education through our comprehensive digital learning platform.
          </motion.p>
        </div>
      </section>

      {/* Learning Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Learning <span className="text-neon-cyan">Platforms</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {learningFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => {
                  if (feature.title.includes('Library')) setLibraryModal(true);
                  else if (feature.title.includes('VR')) setVrModal(true);
                  else if (feature.title.includes('AI')) setAiTutorModal(true);
                }}
                className="glass-panel neon-border rounded-3xl p-6 cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-sora text-xl font-bold text-deep-space mb-3 group-hover:text-electric-blue transition-colors">
                  {feature.title}
                </h3>
                <p className="font-inter text-deep-space/70 leading-relaxed text-sm mb-4">
                  {feature.description}
                </p>
                
                <div className="glass-panel rounded-lg p-3">
                  <p className="font-jetbrains text-neon-cyan text-center font-semibold">
                    {feature.stats}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* E-Library Preview */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              E-Library <span className="text-electric-blue">Collection</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
            <Button
              onClick={() => setLibraryModal(true)}
              className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Browse Library
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eLibraryCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-panel neon-border rounded-2xl p-6 hover:neon-glow transition-all duration-300 group cursor-pointer"
                onClick={() => setLibraryModal(true)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="font-sora text-lg font-bold text-deep-space mb-2 group-hover:text-electric-blue transition-colors">
                    {category.name}
                  </h3>
                  <p className="font-jetbrains text-neon-cyan font-semibold">{category.books}</p>
                  <p className="font-inter text-deep-space/70 text-sm">Resources Available</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* VR Learning Showcase */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-6">
                <span className="text-neon-cyan">Virtual Reality</span> Learning
              </h2>
              <p className="font-inter text-xl text-deep-space/70 leading-relaxed mb-8">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Immersive experiences that bring learning to life.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Interactive 3D Environments',
                  'Historical Site Visits',
                  'Scientific Simulations',
                  'Language Immersion'
                ].map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-inter text-deep-space/70">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => setVrModal(true)}
                variant="outline"
                className="glass-panel border-electric-blue text-electric-blue hover:bg-electric-blue/10 font-sora font-semibold px-8 py-6 rounded-xl"
              >
                <Play className="w-5 h-5 mr-2" />
                Explore VR Modules
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, rotateY: -30 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="glass-panel neon-glow rounded-3xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 border-2 border-electric-blue/30 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-8 border-2 border-neon-cyan/30 rounded-full"
                />
                
                <div className="text-center z-10">
                  <Globe className="w-20 h-20 text-electric-blue mx-auto mb-4" />
                  <p className="font-sora text-xl font-bold text-deep-space">Virtual Worlds</p>
                  <p className="font-jetbrains text-neon-cyan text-sm">Awaiting Exploration</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={libraryModal}
        onClose={() => setLibraryModal(false)}
        title="Lorem Digital Library"
        size="xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Comprehensive Collection</h3>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our digital library provides access to over 50,000 academic resources, research papers, e-books, and multimedia content.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {eLibraryCategories.slice(0, 4).map((category) => (
                  <div key={category.name} className="glass-panel rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">{category.icon}</div>
                    <p className="font-inter text-sm font-medium text-deep-space">{category.name}</p>
                    <p className="font-jetbrains text-xs text-electric-blue">{category.books}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-sora text-lg font-semibold text-deep-space">Quick Access</h4>
              <div className="space-y-3">
                {[
                  'Recent Publications',
                  'Popular Downloads',
                  'Recommended Reads',
                  'Research Papers'
                ].map((item) => (
                  <div key={item} className="glass-panel rounded-lg p-3 flex items-center space-x-3 hover:neon-glow transition-all duration-300 cursor-pointer">
                    <Download className="w-4 h-4 text-electric-blue" />
                    <span className="font-inter text-sm text-deep-space/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6">
            <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Library Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-inter font-medium text-deep-space mb-2">Advanced Search</h5>
                <p className="font-inter text-sm text-deep-space/70">AI-powered search with natural language queries and content recommendations.</p>
              </div>
              <div>
                <h5 className="font-inter font-medium text-deep-space mb-2">Offline Access</h5>
                <p className="font-inter text-sm text-deep-space/70">Download resources for offline reading and study sessions.</p>
              </div>
            </div>
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={vrModal}
        onClose={() => setVrModal(false)}
        title="VR Learning Modules"
        size="lg"
      >
        <div className="space-y-6">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Globe className="w-16 h-16 text-electric-blue mx-auto mb-4" />
              <p className="font-sora text-xl font-bold text-deep-space mb-2">Immersive VR Experience</p>
              <p className="font-inter text-deep-space/70">Step into virtual worlds</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Lorem History Tours',
                description: 'Visit ancient civilizations and historical landmarks in immersive 3D environments.',
                duration: '45 minutes'
              },
              {
                title: 'Dolor Science Labs',
                description: 'Conduct virtual experiments in physics, chemistry, and biology labs.',
                duration: '60 minutes'
              },
              {
                title: 'Consectetur Space',
                description: 'Explore the solar system, galaxies, and cosmic phenomena.',
                duration: '30 minutes'
              },
              {
                title: 'Adipiscing Ocean',
                description: 'Dive deep into marine ecosystems and underwater exploration.',
                duration: '40 minutes'
              }
            ].map((module) => (
              <div key={module.title} className="glass-panel neon-border rounded-xl p-6 hover:neon-glow transition-all duration-300">
                <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">{module.title}</h4>
                <p className="font-inter text-deep-space/70 text-sm mb-3">{module.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-jetbrains text-xs text-neon-cyan">Duration: {module.duration}</span>
                  <Button size="sm" variant="outline" className="text-electric-blue border-electric-blue">
                    Launch VR
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={aiTutorModal}
        onClose={() => setAiTutorModal(false)}
        title="AI Tutoring System"
        size="lg"
      >
        <div className="space-y-6">
          <div className="glass-panel rounded-xl p-6 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Consectetur AI Assistant</h3>
            <p className="font-inter text-deep-space/70 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our AI tutor provides personalized learning experiences, adapting to your pace and learning style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-sora text-lg font-semibold text-deep-space">AI Capabilities</h4>
              <div className="space-y-3">
                {[
                  'Natural Language Processing',
                  'Adaptive Learning Paths',
                  'Real-time Feedback',
                  'Progress Tracking'
                ].map((capability) => (
                  <div key={capability} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                      <Brain className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-inter text-deep-space/70">{capability}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-sora text-lg font-semibold text-deep-space">Available 24/7</h4>
              <p className="font-inter text-deep-space/70 text-sm leading-relaxed">
                Access personalized tutoring assistance anytime, anywhere. The AI tutor is always ready to help with homework, explain concepts, and provide practice problems.
              </p>
              <div className="glass-panel rounded-lg p-4">
                <p className="font-jetbrains text-neon-cyan text-center font-semibold">
                  Start Learning Now
                </p>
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