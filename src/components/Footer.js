import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiLinkedin, FiFacebook, FiHeart } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: "Residential Design", href: "#" },
      { name: "Commercial Architecture", href: "#" },
      { name: "Interior Design", href: "#" },
      { name: "Renovation", href: "#" },
      { name: "Sustainable Design", href: "#" }
    ],
    company: [
      { name: "About", href: "#about" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Services", href: "#services" },
      { name: "Testimonials", href: "#" },
      { name: "Contact", href: "#contact" }
    ],
    resources: [
      { name: "Design Blog", href: "#" },
      { name: "Project Gallery", href: "#" },
      { name: "Design Tips", href: "#" },
      { name: "Sustainability Guide", href: "#" },
      { name: "FAQ", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
    { icon: FiHeart, href: "https://pinterest.com", label: "Pinterest" }
  ];

  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-playfair font-bold mb-4 gradient-text">
                Rabecca Mueni
              </h3>
              <p className="text-primary-300 mb-6 leading-relaxed">
                Award-winning architect and interior designer creating beautiful, 
                functional spaces that enhance lives and inspire communities.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FiMail className="text-accent-400" size={18} />
                  <span className="text-primary-300">sarah@chenarchitect.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FiPhone className="text-accent-400" size={18} />
                  <span className="text-primary-300">+1 (415) 555-0123</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FiMapPin className="text-accent-400" size={18} />
                  <span className="text-primary-300">San Francisco, CA</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-playfair font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-playfair font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-playfair font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-primary-300 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-primary-700 mt-12 pt-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* Copyright */}
            <div className="text-primary-400 text-sm">
              © {currentYear} Rabecca Mueni Architecture & Design. All rights reserved.
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-primary-800 rounded-lg flex items-center justify-center text-primary-300 hover:bg-primary-700 hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-6 text-sm text-primary-400">
            <a href="/privacy" className="hover:text-white transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition-colors duration-300">
              Terms of Service
            </a>
            <a href="/cookies" className="hover:text-white transition-colors duration-300">
              Cookie Policy
            </a>
            <a href="/accessibility" className="hover:text-white transition-colors duration-300">
              Accessibility
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 