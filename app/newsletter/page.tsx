'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, FileText, Download, Bell, Mail, Clock, Users, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';

export default function Newsletter() {
  const [selectedNewsletter, setSelectedNewsletter] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [calendarModal, setCalendarModal] = useState(false);

  const newsletters = [
    {
      id: 1,
      title: 'Lorem Monthly Digest',
      date: '2024 January',
      description: 'Comprehensive monthly overview of school activities and achievements.',
      type: 'Monthly Report',
      size: '2.4 MB',
      pages: 12
    },
    {
      id: 2,
      title: 'Dolor Academic Newsletter',
      date: '2024 February',
      description: 'Academic updates, curriculum changes, and educational initiatives.',
      type: 'Academic Update',
      size: '1.8 MB',
      pages: 8
    },
    {
      id: 3,
      title: 'Consectetur Innovation Brief',
      date: '2024 March',
      description: 'Technology updates, innovation projects, and digital learning advances.',
      type: 'Innovation Report',
      size: '3.1 MB',
      pages: 16
    },
    {
      id: 4,
      title: 'Adipiscing Student Life',
      date: '2024 April',
      description: 'Student activities, achievements, sports, and extracurricular highlights.',
      type: 'Student Newsletter',
      size: '2.7 MB',
      pages: 10
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Lorem Science Fair',
      date: '2024-05-15',
      time: '09:00 AM',
      location: 'Main Auditorium',
      type: 'Academic',
      description: 'Annual science exhibition showcasing student research projects.',
      attendees: '500+ Expected'
    },
    {
      id: 2,
      title: 'Dolor Sports Meet',
      date: '2024-05-22',
      time: '08:00 AM',
      location: 'Sports Complex',
      type: 'Sports',
      description: 'Inter-house athletics competition and sports activities.',
      attendees: '800+ Expected'
    },
    {
      id: 3,
      title: 'Consectetur Cultural Night',
      date: '2024-05-29',
      time: '06:00 PM',
      location: 'School Grounds',
      type: 'Cultural',
      description: 'Annual cultural celebration with performances and exhibitions.',
      attendees: '1000+ Expected'
    },
    {
      id: 4,
      title: 'Adipiscing Parent Meet',
      date: '2024-06-05',
      time: '10:00 AM',
      location: 'Conference Hall',
      type: 'Administrative',
      description: 'Parent-teacher conference and academic progress discussion.',
      attendees: '300+ Expected'
    }
  ];

  const eventTypeColors = {
    Academic: 'from-electric-blue to-neon-cyan',
    Sports: 'from-green-500 to-emerald-400',
    Cultural: 'from-purple-500 to-pink-400',
    Administrative: 'from-orange-500 to-yellow-400'
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-background via-soft-frost/30 to-background relative overflow-hidden">
        {/* Animated Elements */}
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
            className="absolute top-20 right-20 w-28 h-28"
          >
            <Calendar className="w-full h-full text-electric-blue" />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-20 left-20 w-24 h-24"
          >
            <FileText className="w-full h-full text-neon-cyan" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sora text-5xl md:text-7xl font-bold text-deep-space mb-6"
          >
            Newsletter & <span className="text-electric-blue">Calendar</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Stay updated with our latest news and upcoming events.
          </motion.p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: FileText, label: 'Newsletters', value: '24+', color: 'text-electric-blue' },
              { icon: Calendar, label: 'Events', value: '48+', color: 'text-neon-cyan' },
              { icon: Users, label: 'Subscribers', value: '2.5K+', color: 'text-purple-500' },
              { icon: Bell, label: 'Notifications', value: '156+', color: 'text-orange-500' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-panel neon-border rounded-2xl p-6 text-center hover:neon-glow transition-all duration-300"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                <div className="font-sora text-2xl font-bold text-deep-space mb-1">{stat.value}</div>
                <div className="font-jetbrains text-sm text-deep-space/70 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Newsletters Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Lorem <span className="text-electric-blue">Newsletters</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsletters.map((newsletter, index) => (
              <motion.div
                key={newsletter.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => setSelectedNewsletter(newsletter)}
                className="glass-panel neon-border rounded-2xl p-6 cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className="w-full aspect-[3/4] bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl mb-4 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-electric-blue group-hover:scale-110 transition-transform" />
                </div>
                
                <div className="space-y-3">
                  <div className="font-jetbrains text-xs text-neon-cyan uppercase tracking-wider">
                    {newsletter.type}
                  </div>
                  <h3 className="font-sora text-lg font-bold text-deep-space group-hover:text-electric-blue transition-colors line-clamp-2">
                    {newsletter.title}
                  </h3>
                  <p className="font-inter text-sm text-deep-space/70 line-clamp-2">
                    {newsletter.description}
                  </p>
                  
                  <div className="flex justify-between items-center pt-2 border-t border-white/20">
                    <span className="font-jetbrains text-xs text-deep-space/70">{newsletter.date}</span>
                    <div className="flex items-center space-x-1">
                      <Download className="w-3 h-3 text-electric-blue" />
                      <span className="font-jetbrains text-xs text-electric-blue">{newsletter.size}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider angle={-3} />

      {/* Calendar Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Upcoming <span className="text-neon-cyan">Events</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
            </p>
            <Button
              onClick={() => setCalendarModal(true)}
              className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow"
            >
              <Calendar className="w-5 h-5 mr-2" />
              View Full Calendar
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setSelectedEvent(event)}
                className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${eventTypeColors[event.type as keyof typeof eventTypeColors]} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-jetbrains text-xs text-neon-cyan uppercase tracking-wider">
                        {event.type}
                      </span>
                      <span className="font-jetbrains text-xs text-deep-space/70">
                        {event.date}
                      </span>
                    </div>
                    
                    <h3 className="font-sora text-xl font-bold text-deep-space group-hover:text-electric-blue transition-colors mb-3">
                      {event.title}
                    </h3>
                    
                    <p className="font-inter text-deep-space/70 text-sm leading-relaxed mb-4">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-electric-blue" />
                        <span className="font-inter text-sm text-deep-space/70">{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-electric-blue" />
                        <span className="font-inter text-sm text-deep-space/70">{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-electric-blue" />
                        <span className="font-inter text-sm text-deep-space/70">{event.attendees}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Subscription Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/30 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Subscribe to <span className="text-neon-cyan">Updates</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70 max-w-2xl mx-auto">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-panel neon-border rounded-3xl p-8"
          >
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex items-center space-x-3 flex-1">
                <Mail className="w-6 h-6 text-electric-blue" />
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="flex-1 bg-transparent border-none outline-none font-inter text-deep-space placeholder-deep-space/50"
                />
              </div>
              <Button
                className="bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold px-8 py-6 rounded-xl neon-glow"
              >
                <Bell className="w-5 h-5 mr-2" />
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={!!selectedNewsletter}
        onClose={() => setSelectedNewsletter(null)}
        title={selectedNewsletter?.title || ''}
        size="lg"
      >
        {selectedNewsletter && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[3/4] bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
                <FileText className="w-24 h-24 text-electric-blue" />
              </div>
              <div className="space-y-4">
                <div>
                  <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">
                    {selectedNewsletter.type}
                  </span>
                  <h3 className="font-sora text-2xl font-bold text-deep-space mt-1">
                    {selectedNewsletter.title}
                  </h3>
                </div>
                
                <p className="font-inter text-deep-space/70 leading-relaxed">
                  {selectedNewsletter.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-panel rounded-lg p-3">
                    <p className="font-jetbrains text-xs text-electric-blue uppercase">Date</p>
                    <p className="font-inter text-deep-space font-medium">{selectedNewsletter.date}</p>
                  </div>
                  <div className="glass-panel rounded-lg p-3">
                    <p className="font-jetbrains text-xs text-electric-blue uppercase">Size</p>
                    <p className="font-inter text-deep-space font-medium">{selectedNewsletter.size}</p>
                  </div>
                  <div className="glass-panel rounded-lg p-3">
                    <p className="font-jetbrains text-xs text-electric-blue uppercase">Pages</p>
                    <p className="font-inter text-deep-space font-medium">{selectedNewsletter.pages}</p>
                  </div>
                  <div className="glass-panel rounded-lg p-3">
                    <p className="font-jetbrains text-xs text-electric-blue uppercase">Format</p>
                    <p className="font-inter text-deep-space font-medium">PDF</p>
                  </div>
                </div>
                
                <Button
                  className="w-full bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold py-6 rounded-xl neon-glow"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Newsletter
                </Button>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h4 className="font-sora text-lg font-semibold text-deep-space mb-3">Newsletter Contents</h4>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. This newsletter includes comprehensive coverage of school activities, academic achievements, and upcoming initiatives.
              </p>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || ''}
        size="lg"
      >
        {selectedEvent && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className={`w-16 h-16 bg-gradient-to-br ${eventTypeColors[selectedEvent.type as keyof typeof eventTypeColors]} rounded-2xl flex items-center justify-center`}>
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">
                  {selectedEvent.type} Event
                </span>
                <h3 className="font-sora text-2xl font-bold text-deep-space">
                  {selectedEvent.title}
                </h3>
              </div>
            </div>

            <p className="font-inter text-deep-space/70 leading-relaxed text-lg">
              {selectedEvent.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-panel rounded-xl p-4 text-center">
                <Calendar className="w-8 h-8 text-electric-blue mx-auto mb-2" />
                <p className="font-jetbrains text-xs text-electric-blue uppercase">Date</p>
                <p className="font-inter text-deep-space font-medium">{selectedEvent.date}</p>
              </div>
              
              <div className="glass-panel rounded-xl p-4 text-center">
                <Clock className="w-8 h-8 text-neon-cyan mx-auto mb-2" />
                <p className="font-jetbrains text-xs text-neon-cyan uppercase">Time</p>
                <p className="font-inter text-deep-space font-medium">{selectedEvent.time}</p>
              </div>
              
              <div className="glass-panel rounded-xl p-4 text-center">
                <MapPin className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="font-jetbrains text-xs text-purple-500 uppercase">Location</p>
                <p className="font-inter text-deep-space font-medium">{selectedEvent.location}</p>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sora text-lg font-semibold text-deep-space mb-1">Expected Attendance</h4>
                  <p className="font-inter text-deep-space/70">{selectedEvent.attendees}</p>
                </div>
                <Users className="w-12 h-12 text-electric-blue" />
              </div>
            </div>
          </div>
        )}
      </PopupModal>

      <PopupModal
        isOpen={calendarModal}
        onClose={() => setCalendarModal(false)}
        title="Academic Calendar"
        size="xl"
      >
        <div className="space-y-6">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/10 to-neon-cyan/10 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <Calendar className="w-20 h-20 text-electric-blue mx-auto mb-4" />
              <p className="font-sora text-2xl font-bold text-deep-space mb-2">Interactive Calendar</p>
              <p className="font-inter text-deep-space/70">Lorem ipsum dolor sit amet consectetur</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Dolor Event Categories</h3>
              {Object.entries(eventTypeColors).map(([type, color]) => (
                <div key={type} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 bg-gradient-to-r ${color} rounded-full`}></div>
                  <span className="font-inter text-deep-space/70">{type} Events</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Lorem Quick Stats</h3>
              <div className="space-y-3">
                {[
                  { label: 'Total Events', value: '48' },
                  { label: 'This Month', value: '12' },
                  { label: 'Academic Events', value: '18' },
                  { label: 'Sports Events', value: '15' }
                ].map((stat) => (
                  <div key={stat.label} className="flex justify-between items-center glass-panel rounded-lg p-3">
                    <span className="font-inter text-deep-space/70">{stat.label}</span>
                    <span className="font-jetbrains text-electric-blue font-bold">{stat.value}</span>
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