import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '8', label: 'Years Experience' },
    { number: '15+', label: 'Awards Won' },
    { number: '100%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="about" className="section-padding bg-primary-50 dark:bg-primary-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                alt="Rabecca Mueni - Architect & Interior Designer"
                                 className="w-full h-[400px] sm:h-[500px] md:h-[600px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
            
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
                             className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white dark:bg-primary-900 p-4 sm:p-6 rounded-xl shadow-xl"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent-100 dark:bg-accent-900 rounded-lg">
                  <FiAward className="text-accent-600 dark:text-accent-400" size={20} />
                </div>
                <div>
                  <p className="text-sm text-primary-600 dark:text-primary-400">Award Winner</p>
                  <p className="font-semibold text-primary-900 dark:text-white">Best Design 2023</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-4">
                About <span className="gradient-text">Rabecca Mueni</span>
              </h2>
              <p className="text-lg text-primary-600 dark:text-primary-400 mb-6">
                Licensed Architect & Interior Designer
              </p>
            </div>

            <div className="space-y-4 text-primary-700 dark:text-primary-300">
              <p>
                With over 8 years of experience in architectural design and interior styling, 
                I specialize in creating spaces that are not only visually stunning but also 
                functional and sustainable. My approach combines modern aesthetics with timeless 
                principles, ensuring each project stands the test of time.
              </p>
              <p>
                I believe that great design has the power to transform lives. Every space I create 
                is thoughtfully designed to enhance the daily experience of its inhabitants, 
                whether it's a cozy family home or a dynamic commercial environment.
              </p>
              <p>
                My work has been recognized with multiple industry awards, and I'm passionate 
                about staying at the forefront of design trends while maintaining the highest 
                standards of quality and craftsmanship.
              </p>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <FiMapPin className="text-accent-600 dark:text-accent-400" size={20} />
                <span className="text-primary-700 dark:text-primary-300">San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail className="text-accent-600 dark:text-accent-400" size={20} />
                <span className="text-primary-700 dark:text-primary-300">sarah@chenarchitect.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone className="text-accent-600 dark:text-accent-400" size={20} />
                <span className="text-primary-700 dark:text-primary-300">+1 (415) 555-0123</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-primary-200 dark:border-primary-700"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-primary-900 dark:text-white mb-2">
                {stat.number}
              </div>
              <div className="text-primary-600 dark:text-primary-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About; 