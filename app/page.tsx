'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Calendar, Trophy, Star, Medal, Award, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import FloatingCapsule from '@/components/FloatingCapsule';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { quickStats, achievements } from '@/data/placeholderData';

const iconMap = {
  users: Users,
  'graduation-cap': GraduationCap,
  calendar: Calendar,
  trophy: Trophy,
  star: Star,
  medal: Medal,
  award: Award,
};

export default function Home() {
  const [selectedAchievement, setSelectedAchievement] = useState<any>(null);
  const [schoolLifeModal, setSchoolLifeModal] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      {/* Quick Stats Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Lorem Ipsum <span className="text-electric-blue">Statistics</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap];
              return (
                <FloatingCapsule
                  key={stat.label}
                  icon={Icon}
                  value={stat.value}
                  label={stat.label}
                  index={index}
                />
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* School Life Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/30 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Consectetur <span className="text-neon-cyan">School Life</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Ut enim ad minim veniam quis nostrud exercitation ullamco laboris
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSchoolLifeModal(true)}
              className="glass-panel neon-border rounded-2xl px-8 py-4 font-sora font-semibold text-electric-blue hover:neon-glow transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Explore School Life</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Academic Excellence', 'Innovation Hub', 'Community Spirit'].map((title, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative group cursor-pointer"
                onClick={() => setSchoolLifeModal(true)}
              >
                <div className="glass-panel rounded-3xl p-8 hover:neon-glow transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">{title}</h3>
                  <p className="font-inter text-deep-space/70 leading-relaxed">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* Achievements Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              <span className="text-electric-blue">Adipiscing</span> Achievements
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Excepteur sint occaecat cupidatat non proident sunt in culpa
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = iconMap[achievement.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  onClick={() => setSelectedAchievement(achievement)}
                  className="glass-panel neon-border rounded-2xl p-6 cursor-pointer hover:neon-glow transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="font-jetbrains text-xs text-neon-cyan uppercase tracking-wider mb-2">
                    {achievement.category}
                  </div>
                  <h3 className="font-sora text-lg font-bold text-deep-space mb-2">
                    {achievement.title}
                  </h3>
                  <p className="font-inter text-sm text-deep-space/70 line-clamp-2">
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={schoolLifeModal}
        onClose={() => setSchoolLifeModal(false)}
        title="Lorem School Life Experience"
        size="lg"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img
              src="https://images.pexels.com/photos/1370296/pexels-photo-1370296.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="School Life"
              className="w-full h-48 object-cover rounded-xl"
            />
            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Dolor Sit Activities</h3>
              <p className="font-inter text-deep-space/70">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <ul className="font-inter text-sm text-deep-space/70 space-y-2">
                <li>• Academic Excellence Programs</li>
                <li>• Student Leadership Development</li>
                <li>• Cultural and Arts Activities</li>
                <li>• Sports and Wellness Programs</li>
              </ul>
            </div>
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={!!selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
        title={selectedAchievement?.title || ''}
      >
        {selectedAchievement && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center">
                {(() => {
                  const Icon = iconMap[selectedAchievement.icon as keyof typeof iconMap];
                  return <Icon className="w-8 h-8 text-white" />;
                })()}
              </div>
              <div>
                <div className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">
                  {selectedAchievement.category}
                </div>
                <h3 className="font-sora text-2xl font-bold text-deep-space">
                  {selectedAchievement.title}
                </h3>
              </div>
            </div>
            <p className="font-inter text-deep-space/70 leading-relaxed text-lg">
              {selectedAchievement.description}
            </p>
            <div className="glass-panel rounded-xl p-4">
              <p className="font-inter text-deep-space/70">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
              </p>
            </div>
          </div>
        )}
      </PopupModal>

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}