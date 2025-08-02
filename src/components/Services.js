import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FiHome, 
  FiBriefcase, 
  FiLayout, 
  FiDroplet, 
  FiSun, 
  FiZap,
  FiCheckCircle,
  FiAward,
  FiUsers,
} from 'react-icons/fi';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: FiHome,
      title: "Residential Design",
      description: "Custom home designs that reflect your lifestyle and preferences, from concept to completion.",
      features: ["Custom Floor Plans", "Interior Design", "Kitchen & Bath Design", "Outdoor Living Spaces"]
    },
    {
      icon: FiBriefcase,
      title: "Commercial Architecture",
      description: "Professional spaces designed for productivity, brand identity, and employee well-being.",
      features: ["Office Design", "Retail Spaces", "Restaurants", "Healthcare Facilities"]
    },
    {
      icon: FiLayout,
      title: "Interior Design",
      description: "Transform your space with thoughtful interior design that balances aesthetics and functionality.",
      features: ["Space Planning", "Furniture Selection", "Color Schemes", "Lighting Design"]
    },
    {
      icon: FiDroplet,
      title: "Sustainable Design",
      description: "Eco-friendly solutions that reduce environmental impact while creating beautiful, efficient spaces.",
      features: ["Green Building", "Energy Efficiency", "Sustainable Materials", "Water Conservation"]
    },
    {
      icon: FiSun,
      title: "Renovation & Remodeling",
      description: "Breathe new life into existing spaces with strategic renovations and modern updates.",
      features: ["Kitchen Remodels", "Bathroom Updates", "Whole House Renovations", "Additions"]
    },
    {
      icon: FiZap,
      title: "Smart Home Integration",
      description: "Seamlessly integrate technology into your home for comfort, security, and energy efficiency.",
      features: ["Home Automation", "Security Systems", "Energy Management", "Entertainment Systems"]
    }
  ];

  const processSteps = [
    {
      icon: FiUsers,
      title: "Consultation",
      description: "Initial meeting to understand your vision, needs, and project requirements."
    },
    {
      icon: FiLayout,
      title: "Design Phase",
      description: "Concept development, space planning, and detailed design documentation."
    },
    {
      icon: FiCheckCircle,
      title: "Approval",
      description: "Review and refine designs based on your feedback and preferences."
    },
    {
      icon: FiAward,
      title: "Implementation",
      description: "Professional project management and construction oversight."
    }
  ];

  return (
    <section id="services" className="section-padding bg-primary-50 dark:bg-primary-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-base sm:text-lg text-primary-600 dark:text-primary-400 max-w-3xl mx-auto px-4 sm:px-0">
            Comprehensive architectural and interior design services tailored to your unique vision. 
            From initial concept to final completion, we guide you through every step of the process.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-primary-900 p-6 sm:p-8 rounded-2xl shadow-lg card-hover"
            >
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="text-accent-600 dark:text-accent-400" size={28} />
              </div>
              
              <h3 className="text-xl font-playfair font-bold mb-4 text-primary-900 dark:text-white">
                {service.title}
              </h3>
              
              <p className="text-primary-600 dark:text-primary-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-2 text-sm text-primary-700 dark:text-primary-300">
                    <div className="w-1.5 h-1.5 bg-accent-500 rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Design Process */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
            Our <span className="gradient-text">Design Process</span>
          </h3>
          <p className="text-lg text-primary-600 dark:text-primary-400 max-w-2xl mx-auto">
            A collaborative approach that ensures your vision becomes reality through our proven design methodology.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              className="text-center"
            >
              <div className="relative">
                <div className="w-20 h-20 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="text-accent-600 dark:text-accent-400" size={32} />
                </div>
                
                {/* Connector Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-primary-200 dark:bg-primary-700 transform -translate-y-1/2 z-0"></div>
                )}
              </div>
              
              <div className="bg-white dark:bg-primary-900 p-6 rounded-xl shadow-lg">
                <h4 className="text-lg font-playfair font-bold mb-3 text-primary-900 dark:text-white">
                  {step.title}
                </h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-800 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-playfair font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Let's discuss your vision and create something extraordinary together. 
              Schedule a consultation to begin your design journey.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-primary-800 px-8 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors duration-300"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 