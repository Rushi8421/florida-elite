import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowDown } from 'react-icons/fi';
import heroMansion from '../assets/hero-mansion.jpg';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroMansion})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 via-navy-deep/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 text-center lg:text-left">
        <div className="max-w-4xl">
          <motion.h1
            className="text-luxury-hero mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Discover Your 
            <span className="block text-gold-primary">Florida Dream</span>
          </motion.h1>

          <motion.h2
            className="text-luxury-subheading text-pearl-white/90 mb-8 max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Luxury Homes for Global Elite
          </motion.h2>

          <motion.p
            className="text-xl lg:text-2xl text-pearl-white/80 mb-12 max-w-3xl font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            From Europe's charm to the Middle East's vision – our concierge unlocks 
            Florida's opulent shores with seamless, full-service expertise.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link
              to="contact"
              smooth={true}
              offset={-100}
              duration={800}
              className="btn-luxury cursor-pointer"
            >
              Connect with Your Concierge
            </Link>
            
            <Link
              to="about"
              smooth={true}
              offset={-100}
              duration={800}
              className="btn-luxury-outline cursor-pointer"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <Link
          to="about"
          smooth={true}
          offset={-100}
          duration={800}
          className="flex flex-col items-center text-pearl-white/60 hover:text-gold-primary transition-colors duration-300 cursor-pointer"
        >
          <span className="text-sm font-medium mb-2">Discover More</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiArrowDown size={24} />
          </motion.div>
        </Link>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-gold-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-gold-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;