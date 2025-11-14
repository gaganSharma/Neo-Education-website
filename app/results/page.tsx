'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Award, BarChart3, Users, Calendar, Download } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';
import { academicResults } from '@/data/placeholderData';

export default function Results() {
  const [selectedSubject, setSelectedSubject] = useState<any>(null);
  const [analyticsModal, setAnalyticsModal] = useState(false);

  const performanceMetrics = [
    {
      title: 'Lorem Pass Rate',
      value: '94.2%',
      change: '+5.3%',
      icon: TrendingUp,
      color: 'text-green-500'
    },
    {
      title: 'Dolor Average Score',
      value: '87.8',
      change: '+3.2',
      icon: BarChart3,
      color: 'text-blue-500'
    },
    {
      title: 'Consectetur Excellence',
      value: '45.6%',
      change: '+8.1%',
      icon: Award,
      color: 'text-yellow-500'
    },
    {
      title: 'Adipiscing Participation',
      value: '98.7%',
      change: '+1.9%',
      icon: Users,
      color: 'text-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Chart Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-20 w-32 h-32"
          >
            <BarChart3 className="w-full h-full text-electric-blue" />
          </motion.div>
          
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="absolute bottom-20 left-20 w-24 h-24"
          >
            <TrendingUp className="w-full h-full text-neon-cyan" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            Academic <span className="text-electric-blue">Results</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Track academic performance and achievements through our comprehensive dashboard.
          </motion.p>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Performance <span className="text-neon-cyan">Overview</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 50, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-panel neon-border rounded-3xl p-8 hover:neon-glow transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <metric.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-sora text-4xl font-bold text-deep-space mb-2 glow-pulse">
                  {metric.value}
                </h3>
                <p className="font-inter text-deep-space/70 mb-3">{metric.title}</p>
                
                <div className={`flex items-center justify-center space-x-1 ${metric.color}`}>
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-jetbrains text-sm font-semibold">{metric.change}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Subject-wise Results */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Subject <span className="text-electric-blue">Performance</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
            <Button
              onClick={() => setAnalyticsModal(true)}
              className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow"
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              View Analytics
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academicResults.map((subject, index) => (
              <motion.div
                key={subject.subject}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setSelectedSubject(subject)}
                className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="font-sora text-2xl font-bold text-deep-space group-hover:text-electric-blue transition-colors">
                    {subject.subject}
                  </h3>
                  <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Pass Rate */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-inter text-deep-space/70">Pass Rate</span>
                      <span className="font-jetbrains text-electric-blue font-bold">{subject.passRate}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${subject.passRate}%` }}
                        transition={{ delay: index * 0.3 + 0.5, duration: 1 }}
                        className="bg-gradient-to-r from-electric-blue to-neon-cyan h-2 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Average Score */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-inter text-deep-space/70">Average Score</span>
                      <span className="font-jetbrains text-neon-cyan font-bold">{subject.average}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${subject.average}%` }}
                        transition={{ delay: index * 0.3 + 0.7, duration: 1 }}
                        className="bg-gradient-to-r from-neon-cyan to-electric-blue h-2 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Top Score */}
                  <div className="glass-panel rounded-lg p-3 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-inter text-deep-space/70 text-sm">Top Score</span>
                      <span className="font-jetbrains text-deep-space font-bold">{subject.topScore}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* Performance Trends */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Yearly <span className="text-neon-cyan">Trends</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Excepteur sint occaecat cupidatat non proident sunt in culpa
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-panel neon-border rounded-3xl p-12 mb-8"
          >
            {/* Mock Chart */}
            <div className="aspect-video flex items-end justify-center space-x-8">
              {[65, 78, 85, 92, 88, 94].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${height}%` }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  className="bg-gradient-to-t from-electric-blue to-neon-cyan rounded-t-lg w-16 min-h-[20px] relative group"
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-jetbrains text-sm text-deep-space bg-white px-2 py-1 rounded shadow">
                      {height}%
                    </span>
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                    <span className="font-jetbrains text-xs text-deep-space/70">
                      {2018 + index}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              className="glass-panel border-electric-blue text-electric-blue hover:bg-electric-blue/10 font-sora font-semibold px-8 py-6 rounded-xl"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Report
            </Button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={!!selectedSubject}
        onClose={() => setSelectedSubject(null)}
        title={selectedSubject?.subject || ''}
        size="lg"
      >
        {selectedSubject && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-panel rounded-xl p-6 text-center">
                <TrendingUp className="w-10 h-10 text-electric-blue mx-auto mb-4" />
                <h4 className="font-sora text-xl font-bold text-deep-space mb-2">Pass Rate</h4>
                <p className="font-jetbrains text-3xl text-electric-blue font-bold">{selectedSubject.passRate}%</p>
              </div>
              
              <div className="glass-panel rounded-xl p-6 text-center">
                <BarChart3 className="w-10 h-10 text-neon-cyan mx-auto mb-4" />
                <h4 className="font-sora text-xl font-bold text-deep-space mb-2">Average</h4>
                <p className="font-jetbrains text-3xl text-neon-cyan font-bold">{selectedSubject.average}</p>
              </div>
              
              <div className="glass-panel rounded-xl p-6 text-center">
                <Award className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
                <h4 className="font-sora text-xl font-bold text-deep-space mb-2">Top Score</h4>
                <p className="font-jetbrains text-3xl text-yellow-500 font-bold">{selectedSubject.topScore}</p>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-4">Performance Analysis</h4>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The subject shows excellent performance with consistent improvement over the academic year.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-sora font-semibold text-deep-space mb-3">Strengths</h5>
                <ul className="font-inter text-deep-space/70 space-y-1 text-sm">
                  <li>• Strong foundational concepts</li>
                  <li>• Consistent performance</li>
                  <li>• High engagement levels</li>
                </ul>
              </div>
              <div>
                <h5 className="font-sora font-semibold text-deep-space mb-3">Areas for Improvement</h5>
                <ul className="font-inter text-deep-space/70 space-y-1 text-sm">
                  <li>• Advanced problem solving</li>
                  <li>• Practical applications</li>
                  <li>• Time management</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={analyticsModal}
        onClose={() => setAnalyticsModal(false)}
        title="Detailed Analytics"
        size="xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Performance Insights</h3>
              <div className="space-y-3">
                {[
                  { label: 'Overall Grade Average', value: '87.8', trend: '+3.2' },
                  { label: 'Student Participation', value: '94.5%', trend: '+5.8%' },
                  { label: 'Assignment Completion', value: '91.2%', trend: '+2.1%' },
                  { label: 'Test Performance', value: '85.7%', trend: '+4.5%' },
                ].map((insight) => (
                  <div key={insight.label} className="glass-panel rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-inter text-deep-space font-medium">{insight.label}</span>
                      <div className="text-right">
                        <span className="font-jetbrains text-electric-blue font-bold">{insight.value}</span>
                        <span className="font-jetbrains text-green-500 text-sm ml-2">{insight.trend}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-sora text-2xl font-bold text-deep-space">Monthly Breakdown</h3>
              <div className="aspect-square bg-gradient-to-br from-electric-blue/10 to-neon-cyan/10 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <Calendar className="w-16 h-16 text-electric-blue mx-auto mb-4" />
                  <p className="font-sora text-lg font-bold text-deep-space">Interactive Chart</p>
                  <p className="font-inter text-deep-space/70 text-sm">Monthly performance data</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6">
            <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Key Observations</h4>
            <p className="font-inter text-deep-space/70 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Overall academic performance shows consistent improvement across all subjects with notable excellence in STEM fields. Student engagement and participation levels have reached record highs this academic year.
            </p>
          </div>
        </div>
      </PopupModal>

      <Footer />
      <FloatingQuickNav />
    </div>
  );
}