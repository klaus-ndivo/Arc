import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiMapPin, FiCalendar, FiMaximize2 } from 'react-icons/fi';

const ProjectModal = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="modal-backdrop"
      onClick={handleBackdropClick}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 50 }}
        transition={{ duration: 0.3 }}
        className="modal-content"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-primary-900/90 rounded-full text-primary-800 dark:text-white hover:bg-white dark:hover:bg-primary-800 transition-colors duration-300"
        >
          <FiX size={24} />
        </button>

        <div className="p-6">
          {/* Project Header */}
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-primary-600 dark:text-primary-400 mb-4">
              <div className="flex items-center space-x-2">
                <FiMapPin size={16} />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCalendar size={16} />
                <span>{project.year}</span>
              </div>
              <span className="bg-primary-100 dark:bg-primary-800 px-3 py-1 rounded-full text-sm">
                {project.category}
              </span>
              <span className="bg-accent-100 dark:bg-accent-900 px-3 py-1 rounded-full text-sm text-accent-700 dark:text-accent-300">
                {project.type}
              </span>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative mb-6">
            <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden">
              <img
                src={project.images[currentImageIndex]}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/90 dark:bg-primary-900/90 rounded-full text-primary-800 dark:text-white hover:bg-white dark:hover:bg-primary-800 transition-colors duration-300"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white/90 dark:bg-primary-900/90 rounded-full text-primary-800 dark:text-white hover:bg-white dark:hover:bg-primary-800 transition-colors duration-300"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {project.images.length}
              </div>
            </div>

            {/* Thumbnail Navigation */}
            {project.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {project.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'border-primary-800 dark:border-primary-200'
                        : 'border-transparent hover:border-primary-400 dark:hover:border-primary-600'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${project.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Description */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-playfair font-bold mb-4">Project Overview</h3>
              <p className="text-primary-700 dark:text-primary-300 leading-relaxed mb-6">
                {project.longDescription}
              </p>
              
              <h4 className="text-lg font-playfair font-bold mb-3">Key Features</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                    <span className="text-primary-700 dark:text-primary-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Info */}
            <div className="space-y-6">
              <div className="bg-primary-50 dark:bg-primary-800 p-6 rounded-lg">
                <h4 className="text-lg font-playfair font-bold mb-4">Project Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-primary-600 dark:text-primary-400">Area:</span>
                    <span className="font-medium">{project.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary-600 dark:text-primary-400">Status:</span>
                    <span className="font-medium">{project.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary-600 dark:text-primary-400">Category:</span>
                    <span className="font-medium">{project.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-primary-600 dark:text-primary-400">Type:</span>
                    <span className="font-medium">{project.type}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  // Here you could open the image in full screen or download
                  window.open(project.images[currentImageIndex], '_blank');
                }}
                className="w-full flex items-center justify-center space-x-2 bg-primary-800 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors duration-300"
              >
                <FiMaximize2 size={18} />
                <span>View Full Size</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal; 