import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    'Quick Links': [
      { title: 'About Us', href: '/about' },
      { title: 'Admissions', href: '/contact' },
      { title: 'Faculty', href: '/about#leadership' },
      { title: 'Campus Tour', href: '/facility-explorer' },
    ],
    'Academics': [
      { title: 'Programs', href: '/digital-learning' },
      { title: 'Results', href: '/results' },
      { title: 'Calendar', href: '/newsletter' },
      { title: 'Library', href: '/digital-learning#library' },
    ],
    'Innovation': [
      { title: 'Smart Campus', href: '/smart-campus' },
      { title: 'Robotics Lab', href: '/robotics' },
      { title: 'AI Learning', href: '/digital-learning#ai' },
      { title: 'Tech Support', href: '/contact#tech' },
    ],
    'Campus Life': [
      { title: 'Facilities', href: '/facility-explorer' },
      { title: 'Gallery', href: '/gallery' },
      { title: 'Events', href: '/newsletter#events' },
      { title: 'Sports', href: '/facility-explorer#sports' },
    ],
  };

  return (
    <footer className="bg-deep-space text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-neon-cyan rounded-full floating-shape"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-electric-blue rounded-full floating-shape" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-neon-cyan rounded-full floating-shape" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-electric-blue to-neon-cyan rounded-lg flex items-center justify-center">
                <span className="text-white font-sora font-bold text-2xl">N</span>
              </div>
              <div>
                <h2 className="text-2xl font-sora font-bold">Neo-Education</h2>
                <p className="text-sm font-jetbrains text-neon-cyan">Institute</p>
              </div>
            </div>
            <p className="font-inter text-gray-300 mb-6 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Futuristic education for tomorrow's leaders, 
              integrating innovation with traditional values.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center hover:neon-glow transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-sora font-semibold text-neon-cyan mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="font-inter text-gray-300 hover:text-neon-cyan transition-colors duration-300"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-white/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-neon-cyan" />
            </div>
            <div>
              <p className="font-inter text-sm text-gray-300">Lorem ipsum dolor sit</p>
              <p className="font-inter text-sm text-gray-300">Consectetur, Adipiscing 12345</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-neon-cyan" />
            </div>
            <div>
              <p className="font-inter text-sm text-gray-300">+1 (555) 123-4567</p>
              <p className="font-inter text-sm text-gray-300">Mon-Fri 8:00-17:00</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 glass-panel rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-neon-cyan" />
            </div>
            <div>
              <p className="font-inter text-sm text-gray-300">info@neo-education.edu</p>
              <p className="font-inter text-sm text-gray-300">admissions@neo-education.edu</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/20 text-center">
          <p className="font-inter text-gray-400">
            © 2023 Neo-Education Institute. Lorem ipsum dolor sit amet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}