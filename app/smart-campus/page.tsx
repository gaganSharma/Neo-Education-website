'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Video, Monitor, Wifi, Shield, Zap, Database, Smartphone } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { smartCampusFeatures } from '@/data/placeholderData';

const iconMap = {
  'credit-card': CreditCard,
  video: Video,
  monitor: Monitor,
  wifi: Wifi,
  shield: Shield,
  zap: Zap,
  database: Database,
  smartphone: Smartphone,
};

export default function SmartCampus() {
  const [selectedFeature, setSelectedFeature] = useState<any>(null);
  const [techInfraModal, setTechInfraModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Tech Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-24 h-24 border-2 border-neon-cyan rounded-lg floating-shape"></div>
          <div className="absolute bottom-20 right-20 w-16 h-16 border-2 border-electric-blue rounded-full floating-shape" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 right-1/4 w-32 h-32 border-2 border-neon-cyan/50 rounded-lg floating-shape" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            <span className="text-electric-blue">Smart</span> Campus
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Experience the future of education with our integrated technology ecosystem.
          </motion.p>
        </div>
      </section>

      {/* Smart Features */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Technology <span className="text-neon-cyan">Integration</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {smartCampusFeatures.map((feature, index) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  onClick={() => setSelectedFeature(feature)}
                  className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">{feature.title}</h3>
                  <p className="font-inter text-deep-space/70 leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-2">
                    {feature.features.map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-neon-cyan rounded-full"></div>
                        <span className="font-inter text-sm text-deep-space/70">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Tech Infrastructure Diagram */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Network <span className="text-electric-blue">Architecture</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
          </motion.div>

          {/* Futuristic Network Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-panel neon-border rounded-3xl p-12 mb-8 relative overflow-hidden"
          >
            {/* Central Hub */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-32 h-32 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center glow-pulse"
              >
                <Database className="w-12 h-12 text-white" />
              </motion.div>
              
              {/* Connected Nodes */}
              {[
                { Icon: CreditCard, position: 'top-left', delay: 0 },
                { Icon: Video, position: 'top-right', delay: 1 },
                { Icon: Monitor, position: 'bottom-left', delay: 2 },
                { Icon: Smartphone, position: 'bottom-right', delay: 3 },
              ].map(({ Icon, position, delay }) => (
                <motion.div
                  key={position}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: delay * 0.2 }}
                  className={`absolute w-16 h-16 glass-panel neon-border rounded-full flex items-center justify-center ${
                    position === 'top-left' ? '-top-8 -left-8' :
                    position === 'top-right' ? '-top-8 -right-8' :
                    position === 'bottom-left' ? '-bottom-8 -left-8' :
                    '-bottom-8 -right-8'
                  }`}
                >
                  <Icon className="w-6 h-6 text-electric-blue" />
                </motion.div>
              ))}
              
              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <motion.line
                  x1="50%" y1="50%" x2="25%" y2="25%"
                  stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
                <motion.line
                  x1="50%" y1="50%" x2="75%" y2="25%"
                  stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7 }}
                />
                <motion.line
                  x1="50%" y1="50%" x2="25%" y2="75%"
                  stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                />
                <motion.line
                  x1="50%" y1="50%" x2="75%" y2="75%"
                  stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="5,5"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1.1 }}
                />
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1F4FFF" />
                    <stop offset="100%" stopColor="#00E0FF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTechInfraModal(true)}
            className="glass-panel neon-border rounded-2xl px-8 py-4 font-sora font-semibold text-electric-blue hover:neon-glow transition-all duration-300 inline-flex items-center space-x-2"
          >
            <Zap className="w-6 h-6" />
            <span>Explore Tech Infrastructure</span>
          </motion.button>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={!!selectedFeature}
        onClose={() => setSelectedFeature(null)}
        title={selectedFeature?.title || ''}
        size="lg"
      >
        {selectedFeature && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center">
                {(() => {
                  const Icon = iconMap[selectedFeature.icon as keyof typeof iconMap];
                  return <Icon className="w-8 h-8 text-white" />;
                })()}
              </div>
              <div>
                <h3 className="font-sora text-2xl font-bold text-deep-space">
                  {selectedFeature.title}
                </h3>
                <p className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">
                  Smart Technology
                </p>
              </div>
            </div>

            <p className="font-inter text-deep-space/70 leading-relaxed text-lg">
              {selectedFeature.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-sora text-lg font-semibold text-deep-space">Key Features</h4>
                <div className="space-y-2">
                  {selectedFeature.features.map((feature: string) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                      <span className="font-inter text-deep-space/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-xl p-4">
                <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Benefits</h4>
                <p className="font-inter text-deep-space/70 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Enhanced security, efficiency, and user experience.
                </p>
              </div>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={techInfraModal}
        onClose={() => setTechInfraModal(false)}
        title="Technology Infrastructure"
        size="xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Network Specifications</h3>
              <div className="space-y-3">
                {[
                  { label: 'Bandwidth', value: '10 Gbps Fiber' },
                  { label: 'Coverage', value: '100% Campus' },
                  { label: 'Access Points', value: '500+ Locations' },
                  { label: 'Security', value: 'Enterprise Grade' },
                ].map((spec) => (
                  <div key={spec.label} className="flex justify-between items-center glass-panel rounded-lg p-3">
                    <span className="font-inter text-deep-space font-medium">{spec.label}</span>
                    <span className="font-jetbrains text-electric-blue text-sm">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Smart Systems</h3>
              <div className="space-y-3">
                {[
                  { system: 'RFID Attendance', status: 'Active' },
                  { system: 'IP Camera Network', status: 'Active' },
                  { system: 'Smart Classrooms', status: 'Active' },
                  { system: 'IoT Sensors', status: 'Monitoring' },
                ].map((sys) => (
                  <div key={sys.system} className="flex justify-between items-center glass-panel rounded-lg p-3">
                    <span className="font-inter text-deep-space font-medium">{sys.system}</span>
                    <span className="font-jetbrains text-neon-cyan text-sm px-2 py-1 bg-neon-cyan/20 rounded">
                      {sys.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6">
            <h3 className="font-sora text-xl font-bold text-deep-space mb-4">Infrastructure Overview</h3>
            <p className="font-inter text-deep-space/70 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Our smart campus infrastructure integrates cutting-edge technology to create a seamless educational environment that enhances learning, improves security, and optimizes resource management.
            </p>
          </div>
        </div>
      </PopupModal>

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}