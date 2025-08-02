import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiChevronLeft, FiChevronRight, FiStar, FiMessageSquare } from 'react-icons/fi';

const Testimonials = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Jennifer & Michael Rodriguez",
      role: "Homeowners",
      location: "Malibu, CA",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      text: "Sarah transformed our vision into a stunning reality. Her attention to detail and innovative design solutions exceeded our expectations. Our coastal villa is not just beautiful—it's perfectly functional for our family's lifestyle."
    },
    {
      name: "David Chen",
      role: "CEO, TechFlow Inc.",
      location: "Palo Alto, CA",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      text: "The office redesign Sarah created for our startup has been transformative. The collaborative spaces she designed have improved team productivity and morale. Her understanding of modern workplace needs is exceptional."
    },
    {
      name: "Amanda Thompson",
      role: "Restaurant Owner",
      location: "Los Angeles, CA",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      text: "Sarah's renovation of our historic restaurant preserved its charm while modernizing the dining experience. Our customers love the new atmosphere, and our business has increased significantly since the renovation."
    },
    {
      name: "Robert & Lisa Williams",
      role: "Mountain Homeowners",
      location: "Aspen, CO",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      text: "Our mountain retreat is everything we dreamed of and more. Sarah's design perfectly balances rustic charm with modern luxury. The home feels like it belongs in the landscape while providing all the comforts we need."
    },
    {
      name: "Maria Garcia",
      role: "Hotel Manager",
      location: "Beverly Hills, CA",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80",
      text: "The lobby redesign Sarah created for our luxury hotel has received countless compliments from guests. Her ability to create sophisticated, welcoming spaces that reflect our brand identity is remarkable."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-lg text-primary-600 dark:text-primary-400 max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience working with us 
            and the beautiful spaces we've created together.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-primary-900 p-8 md:p-12 rounded-2xl shadow-xl"
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                {/* Client Image */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center">
                      <FiMessageSquare className="text-white" size={16} />
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="flex-1 text-center lg:text-left">
                  {/* Rating */}
                  <div className="flex justify-center lg:justify-start gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <FiStar key={i} className="text-accent-500 fill-current" size={20} />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg md:text-xl text-primary-700 dark:text-primary-300 leading-relaxed mb-6 italic">
                    "{testimonials[currentIndex].text}"
                  </blockquote>

                  {/* Client Info */}
                  <div>
                    <h4 className="text-lg font-playfair font-bold text-primary-900 dark:text-white mb-1">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-primary-600 dark:text-primary-400 mb-1">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-sm text-primary-500 dark:text-primary-500">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white dark:bg-primary-900 rounded-full shadow-lg text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors duration-300"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white dark:bg-primary-900 rounded-full shadow-lg text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-800 transition-colors duration-300"
          >
            <FiChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary-800 dark:bg-primary-200 w-8'
                    : 'bg-primary-300 dark:bg-primary-600 hover:bg-primary-400 dark:hover:bg-primary-500'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-primary-200 dark:border-primary-700"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-900 dark:text-white mb-2">
              100%
            </div>
            <div className="text-primary-600 dark:text-primary-400 font-medium">
              Client Satisfaction
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-900 dark:text-white mb-2">
              50+
            </div>
            <div className="text-primary-600 dark:text-primary-400 font-medium">
              Happy Clients
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-900 dark:text-white mb-2">
              4.9
            </div>
            <div className="text-primary-600 dark:text-primary-400 font-medium">
              Average Rating
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-900 dark:text-white mb-2">
              15+
            </div>
            <div className="text-primary-600 dark:text-primary-400 font-medium">
              Awards Won
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials; 