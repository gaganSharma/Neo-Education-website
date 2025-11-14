'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Users, Building2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import AnimatedTimeline from '@/components/AnimatedTimeline';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { leadershipTeam } from '@/data/placeholderData';

export default function About() {
  const [visionModal, setVisionModal] = useState(false);
  const [missionModal, setMissionModal] = useState(false);
  const [selectedLeader, setSelectedLeader] = useState<any>(null);
  const [infrastructureModal, setInfrastructureModal] = useState(false);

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
            About <span className="text-electric-blue">Neo-Education</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Futuristic education for tomorrow's leaders.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setVisionModal(true)}
              className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-sora text-3xl font-bold text-deep-space mb-4">Lorem Vision</h2>
              <p className="font-inter text-deep-space/70 leading-relaxed mb-6">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Click to explore our vision in detail.
              </p>
              <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">Click to expand →</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setMissionModal(true)}
              className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-neon-cyan to-electric-blue rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-sora text-3xl font-bold text-deep-space mb-4">Dolor Mission</h2>
              <p className="font-inter text-deep-space/70 leading-relaxed mb-6">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Click to discover our mission.
              </p>
              <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">Click to expand →</span>
            </motion.div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* History Timeline */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Consectetur <span className="text-neon-cyan">History</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            </p>
          </motion.div>

          <AnimatedTimeline />
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* Leadership Team */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              <span className="text-electric-blue">Leadership</span> Team
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((leader, index) => (
              <motion.div
                key={leader.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedLeader(leader)}
                className="glass-panel neon-border rounded-3xl p-6 cursor-pointer hover:neon-glow transition-all duration-300 group text-center"
              >
                <div className="relative mb-6">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-electric-blue/30 group-hover:border-neon-cyan transition-colors"
                  />
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="font-sora text-xl font-bold text-deep-space mb-2">{leader.name}</h3>
                <p className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider mb-3">
                  {leader.title}
                </p>
                <p className="font-inter text-sm text-deep-space/70 line-clamp-3">
                  {leader.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Infrastructure */}
      <section className="py-20 px-4 bg-gradient-to-br from-background to-soft-frost/30">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Adipiscing <span className="text-neon-cyan">Infrastructure</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Quis autem vel eum iure reprehenderit qui in ea voluptate velit
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setInfrastructureModal(true)}
              className="glass-panel neon-border rounded-2xl px-8 py-4 font-sora font-semibold text-electric-blue hover:neon-glow transition-all duration-300 inline-flex items-center space-x-2"
            >
              <Building2 className="w-6 h-6" />
              <span>Explore Infrastructure</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={visionModal}
        onClose={() => setVisionModal(false)}
        title="Lorem Vision Statement"
        size="lg"
      >
        <div className="space-y-6">
          <div className="glass-panel rounded-xl p-6 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Our Vision</h3>
            <p className="font-inter text-lg text-deep-space/70 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Core Values</h4>
              <ul className="font-inter text-deep-space/70 space-y-2">
                <li>• Innovation in Education</li>
                <li>• Student-Centered Learning</li>
                <li>• Technology Integration</li>
                <li>• Global Perspective</li>
              </ul>
            </div>
            <div>
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Future Goals</h4>
              <ul className="font-inter text-deep-space/70 space-y-2">
                <li>• Digital Transformation</li>
                <li>• Sustainable Practices</li>
                <li>• Community Engagement</li>
                <li>• Excellence in Research</li>
              </ul>
            </div>
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={missionModal}
        onClose={() => setMissionModal(false)}
        title="Dolor Mission Statement"
        size="lg"
      >
        <div className="space-y-6">
          <div className="glass-panel rounded-xl p-6 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-neon-cyan to-electric-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-10 h-10 text-white" />
            </div>
            <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Our Mission</h3>
            <p className="font-inter text-lg text-deep-space/70 leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-sora text-lg font-semibold text-deep-space">Mission Objectives</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Academic Excellence',
                'Character Development',
                'Innovation Culture',
                'Global Citizenship'
              ].map((objective) => (
                <div key={objective} className="glass-panel rounded-lg p-4">
                  <p className="font-inter text-deep-space font-medium">{objective}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={!!selectedLeader}
        onClose={() => setSelectedLeader(null)}
        title={selectedLeader?.name || ''}
      >
        {selectedLeader && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <img
                src={selectedLeader.image}
                alt={selectedLeader.name}
                className="w-40 h-40 rounded-full object-cover border-4 border-electric-blue/30"
              />
              <div className="text-center md:text-left flex-1">
                <h3 className="font-sora text-3xl font-bold text-deep-space mb-2">
                  {selectedLeader.name}
                </h3>
                <p className="font-jetbrains text-lg text-neon-cyan uppercase tracking-wider mb-4">
                  {selectedLeader.title}
                </p>
                <p className="font-inter text-deep-space/70 leading-relaxed">
                  {selectedLeader.bio}
                </p>
              </div>
            </div>
            <div className="glass-panel rounded-xl p-6">
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Additional Information</h4>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={infrastructureModal}
        onClose={() => setInfrastructureModal(false)}
        title="Adipiscing Infrastructure"
        size="xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img
              src="https://images.pexels.com/photos/289737/pexels-photo-289737.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Campus Infrastructure"
              className="w-full h-64 object-cover rounded-xl"
            />
            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Modern Facilities</h3>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our state-of-the-art facilities provide the perfect environment for learning and growth.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Smart Classrooms',
                  'Research Labs',
                  'Digital Library',
                  'Sports Complex',
                  'Auditorium',
                  'Cafeteria'
                ].map((facility) => (
                  <div key={facility} className="glass-panel rounded-lg p-3 text-center">
                    <p className="font-inter text-sm font-medium text-deep-space">{facility}</p>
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