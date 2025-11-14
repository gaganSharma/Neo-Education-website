'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Eye, Mic, Zap, Code, Wrench, Play } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { roboticsProjects } from '@/data/placeholderData';

export default function Robotics() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [labTourModal, setLabTourModal] = useState(false);

  const roboticsFeatures = [
    {
      icon: Bot,
      title: 'Lorem AI Integration',
      description: 'Advanced artificial intelligence systems for autonomous decision making and learning.',
      color: 'from-electric-blue to-neon-cyan'
    },
    {
      icon: Eye,
      title: 'Dolor Computer Vision',
      description: 'Real-time image processing and object recognition capabilities.',
      color: 'from-neon-cyan to-electric-blue'
    },
    {
      icon: Mic,
      title: 'Consectetur Voice Recognition',
      description: 'Natural language processing for human-robot interaction.',
      color: 'from-electric-blue to-neon-cyan'
    },
    {
      icon: Cpu,
      title: 'Adipiscing Processing Power',
      description: 'High-performance computing for complex calculations and simulations.',
      color: 'from-neon-cyan to-electric-blue'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Robot Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute top-20 right-20 w-32 h-32"
          >
            <Bot className="w-full h-full text-electric-blue" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-20 left-20 w-24 h-24"
          >
            <Cpu className="w-full h-full text-neon-cyan" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            <span className="text-electric-blue">Robotics</span> & Innovation Lab
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Where artificial intelligence meets creativity in our state-of-the-art robotics laboratory.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setLabTourModal(true)}
            className="mt-8 glass-panel neon-border rounded-2xl px-8 py-4 font-sora font-semibold text-electric-blue hover:neon-glow transition-all duration-300 inline-flex items-center space-x-2"
          >
            <Play className="w-6 h-6" />
            <span>Virtual Lab Tour</span>
          </motion.button>
        </div>
      </section>

      {/* Robotics Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Core <span className="text-neon-cyan">Technologies</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {roboticsFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, rotateY: -90 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -15, rotateX: 5 }}
                className="glass-panel neon-border rounded-3xl p-6 hover:neon-glow transition-all duration-300 group perspective-1000"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-sora text-xl font-bold text-deep-space mb-4">{feature.title}</h3>
                <p className="font-inter text-deep-space/70 leading-relaxed text-sm">
                  {feature.description}
                </p>

                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-electric-blue/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Robot Projects */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Student <span className="text-electric-blue">Projects</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {roboticsProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.02, y: -10 }}
                onClick={() => setSelectedProject(project)}
                className="glass-panel neon-border rounded-3xl overflow-hidden cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-sora text-2xl font-bold text-deep-space group-hover:text-electric-blue transition-colors">
                      {project.name}
                    </h3>
                    <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  <p className="font-inter text-deep-space/70 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-sora text-sm font-semibold text-electric-blue uppercase tracking-wider">Specifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.specs.map((spec) => (
                        <span
                          key={spec}
                          className="font-jetbrains text-xs bg-electric-blue/10 text-electric-blue px-3 py-1 rounded-full"
                        >
                          {spec}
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

      <NeonDivider angle={-3} />

      {/* Interactive Lab Map */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Lab <span className="text-neon-cyan">Layout</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Excepteur sint occaecat cupidatat non proident sunt in culpa
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-panel neon-border rounded-3xl p-12 relative overflow-hidden"
          >
            {/* Lab Stations */}
            <div className="relative aspect-video">
              {[
                { name: 'AI Workstation', position: { x: 20, y: 30 }, icon: Cpu },
                { name: 'Assembly Area', position: { x: 70, y: 25 }, icon: Wrench },
                { name: 'Testing Zone', position: { x: 50, y: 60 }, icon: Zap },
                { name: 'Programming Hub', position: { x: 25, y: 75 }, icon: Code },
              ].map((station, index) => (
                <motion.div
                  key={station.name}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.3 }}
                  whileHover={{ scale: 1.2 }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${station.position.x}%`, top: `${station.position.y}%` }}
                >
                  <div className="w-16 h-16 glass-panel neon-border rounded-full flex items-center justify-center group-hover:neon-glow transition-all duration-300">
                    <station.icon className="w-6 h-6 text-electric-blue" />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="font-jetbrains text-xs text-neon-cyan whitespace-nowrap bg-deep-space px-2 py-1 rounded">
                      {station.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Background Grid */}
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full">
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1F4FFF" strokeWidth="0.5"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.name || ''}
        size="lg"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="space-y-4">
                <h3 className="font-sora text-2xl font-bold text-deep-space">{selectedProject.name}</h3>
                <p className="font-inter text-deep-space/70 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="space-y-3">
                  <h4 className="font-sora text-lg font-semibold text-electric-blue">Technical Specifications</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedProject.specs.map((spec: string) => (
                      <div key={spec} className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <span className="font-inter text-deep-space/70">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Project Details</h4>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. This project demonstrates advanced robotics concepts including machine learning algorithms, sensor integration, and autonomous decision-making capabilities.
              </p>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={labTourModal}
        onClose={() => setLabTourModal(false)}
        title="Virtual Lab Tour"
        size="xl"
      >
        <div className="space-y-6">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Play className="w-20 h-20 text-electric-blue mx-auto mb-4" />
              <p className="font-sora text-2xl font-bold text-deep-space mb-2">Interactive 360° Tour</p>
              <p className="font-inter text-deep-space/70">Lorem ipsum dolor sit amet consectetur</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Lorem Workstations',
                description: 'High-performance computers with specialized robotics software and simulation environments.',
                icon: Cpu
              },
              {
                title: 'Dolor Equipment',
                description: 'State-of-the-art 3D printers, sensors, actuators, and electronic components.',
                icon: Wrench
              },
              {
                title: 'Consectetur Testing',
                description: 'Dedicated areas for robot testing, debugging, and performance evaluation.',
                icon: Zap
              }
            ].map((feature) => (
              <div key={feature.title} className="glass-panel rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">{feature.title}</h4>
                <p className="font-inter text-deep-space/70 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </PopupModal>

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}