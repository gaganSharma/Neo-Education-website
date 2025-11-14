'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Building, Users, Wrench } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PopupModal from '@/components/PopupModal';
import NeonDivider from '@/components/NeonDivider';
import FloatingQuickNav from '@/components/FloatingQuickNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [adminModal, setAdminModal] = useState(false);
  const [departmentModal, setDepartmentModal] = useState(false);
  const [locationModal, setLocationModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const departments = [
    {
      name: 'Lorem Academic Department',
      contact: 'academic@neo-education.edu',
      phone: '+1 (555) 123-4567',
      head: 'Dr. Lorem Ipsum'
    },
    {
      name: 'Dolor Admissions Office',
      contact: 'admissions@neo-education.edu', 
      phone: '+1 (555) 234-5678',
      head: 'Ms. Dolor Sit'
    },
    {
      name: 'Consectetur Student Affairs',
      contact: 'students@neo-education.edu',
      phone: '+1 (555) 345-6789',
      head: 'Mr. Consectetur Amet'
    }
  ];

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
            Contact <span className="text-electric-blue">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-xl text-deep-space/70 max-w-4xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Get in touch with our team for any inquiries.
          </motion.p>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setAdminModal(true)}
              className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Administration</h3>
              <p className="font-inter text-deep-space/70 mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
              <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">Click to view →</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setDepartmentModal(true)}
              className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-neon-cyan to-electric-blue rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Departments</h3>
              <p className="font-inter text-deep-space/70 mb-4">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
              <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">Click to view →</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLocationModal(true)}
              className="glass-panel neon-border rounded-3xl p-8 cursor-pointer hover:neon-glow transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora text-2xl font-bold text-deep-space mb-4">Location</h3>
              <p className="font-inter text-deep-space/70 mb-4">
                Duis aute irure dolor in reprehenderit in voluptate velit.
              </p>
              <span className="font-jetbrains text-sm text-neon-cyan uppercase tracking-wider">Click to view →</span>
            </motion.div>
          </div>
        </div>
      </section>

      <NeonDivider />

      {/* Contact Form */}
      <section className="py-20 px-4 bg-gradient-to-br from-soft-frost/20 to-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="font-sora text-4xl md:text-5xl font-bold text-deep-space mb-4">
              Send us a <span className="text-neon-cyan">Message</span>
            </h2>
            <p className="font-inter text-xl text-deep-space/70">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="glass-panel neon-border rounded-3xl p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="font-inter font-medium text-deep-space">
                  Lorem Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="glass-panel border-electric-blue/30 focus:border-neon-cyan focus:ring-neon-cyan/20"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-inter font-medium text-deep-space">
                  Dolor Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="glass-panel border-electric-blue/30 focus:border-neon-cyan focus:ring-neon-cyan/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <Label htmlFor="subject" className="font-inter font-medium text-deep-space">
                Consectetur Subject
              </Label>
              <Input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Message subject"
                className="glass-panel border-electric-blue/30 focus:border-neon-cyan focus:ring-neon-cyan/20"
                required
              />
            </div>

            <div className="space-y-2 mb-8">
              <Label htmlFor="message" className="font-inter font-medium text-deep-space">
                Adipiscing Message
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows={6}
                className="glass-panel border-electric-blue/30 focus:border-neon-cyan focus:ring-neon-cyan/20 resize-none"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-to-r from-electric-blue to-neon-cyan hover:from-electric-blue/90 hover:to-neon-cyan/90 text-white font-sora font-semibold py-6 rounded-xl neon-glow group"
            >
              <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
              Send Message
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Modals */}
      <PopupModal
        isOpen={adminModal}
        onClose={() => setAdminModal(false)}
        title="Administration Contacts"
        size="lg"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-sora text-xl font-bold text-deep-space mb-4">Principal's Office</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-electric-blue" />
                  <span className="font-inter text-deep-space/70">principal@neo-education.edu</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-electric-blue" />
                  <span className="font-inter text-deep-space/70">+1 (555) 100-1001</span>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-sora text-xl font-bold text-deep-space mb-4">Vice Principal</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-electric-blue" />
                  <span className="font-inter text-deep-space/70">vp@neo-education.edu</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-electric-blue" />
                  <span className="font-inter text-deep-space/70">+1 (555) 100-1002</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-xl p-6">
            <h3 className="font-sora text-xl font-bold text-deep-space mb-4">Office Hours</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-inter text-deep-space font-medium mb-2">Monday - Friday</p>
                <p className="font-jetbrains text-sm text-electric-blue">8:00 AM - 5:00 PM</p>
              </div>
              <div>
                <p className="font-inter text-deep-space font-medium mb-2">Saturday</p>
                <p className="font-jetbrains text-sm text-electric-blue">9:00 AM - 2:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </PopupModal>

      <PopupModal
        isOpen={departmentModal}
        onClose={() => setDepartmentModal(false)}
        title="Department Contacts"
        size="lg"
      >
        <div className="space-y-4">
          {departments.map((dept, index) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel neon-border rounded-xl p-6 hover:neon-glow transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-sora text-lg font-bold text-deep-space mb-2">{dept.name}</h3>
                  <p className="font-jetbrains text-sm text-neon-cyan mb-3">Head: {dept.head}</p>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-electric-blue" />
                      <span className="font-inter text-sm text-deep-space/70">{dept.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-electric-blue" />
                      <span className="font-inter text-sm text-deep-space/70">{dept.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </PopupModal>

      <PopupModal
        isOpen={locationModal}
        onClose={() => setLocationModal(false)}
        title="Our Location"
        size="lg"
      >
        <div className="space-y-6">
          <div className="aspect-video bg-gradient-to-br from-electric-blue/20 to-neon-cyan/20 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-electric-blue mx-auto mb-4" />
              <p className="font-sora text-xl font-bold text-deep-space mb-2">Interactive Map</p>
              <p className="font-inter text-deep-space/70">Lorem ipsum dolor sit amet consectetur</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Address</h3>
              <p className="font-inter text-deep-space/70 leading-relaxed">
                Neo-Education Institute<br />
                123 Lorem Ipsum Street<br />
                Dolor Sit City, Consectetur 12345<br />
                Adipiscing Country
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-sora text-xl font-bold text-deep-space">Directions</h3>
              <p className="font-inter text-deep-space/70">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. The campus is easily accessible by public transport.
              </p>
              <div className="glass-panel rounded-lg p-4">
                <p className="font-jetbrains text-sm text-electric-blue">GPS Coordinates</p>
                <p className="font-inter text-deep-space/70">40.7128° N, 74.0060° W</p>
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