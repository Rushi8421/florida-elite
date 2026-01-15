import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiSun, FiTrendingUp, FiShield } from 'react-icons/fi';
import miamiMansion from '../assets/miami-mansion.jpg';
import jacksonvilleEstate from '../assets/jacksonville-estate.jpg';
import keywestHome from '../assets/keywest-home.jpg';

const WhyFlorida = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const highlights = [
    {
      icon: FiSun,
      title: 'Year-Round Paradise',
      description: 'Enjoy 365 days of sunshine in the world\'s most desirable coastal destinations',
      stat: '75°F',
      statLabel: 'Average Temperature'
    },
    {
      icon: FiTrendingUp,
      title: 'Investment Excellence',
      description: 'Premium appreciation rates and lucrative rental yields in luxury markets',
      stat: '8.2%',
      statLabel: 'Annual Appreciation'
    },
    {
      icon: FiShield,
      title: 'Tax Advantages',
      description: 'No state income tax and favorable property tax structures for international investors',
      stat: '0%',
      statLabel: 'State Income Tax'
    }
  ];

  const propertyShowcase = [
    {
      title: 'Bay Point Waterfront Estate',
      location: 'Bay Point, Miami',
      description: 'Ultra-luxurious 20,500 sq ft mansion on 1.7 acres with panoramic Biscayne Bay views, private yacht dock, infinity pool, and contemporary architecture. One of Miami\'s most exclusive waterfront addresses.',
      price: 'From $85M',
      image: miamiMansion
    },
    {
      title: 'Ponte Vedra Oceanfront Estate',
      location: 'Ponte Vedra Beach, Jacksonville',
      description: 'Stunning 5,695 sq ft Mediterranean estate with 100 feet of direct Atlantic Ocean frontage, private beach access, soaring ceilings, and panoramic coastal views on Florida\'s prestigious First Coast.',
      price: 'From $7.8M',
      image: jacksonvilleEstate
    },
    {
      title: 'Sunset Key Island Retreat',
      location: 'Sunset Key, Key West',
      description: 'Exclusive Caribbean colonial estate on private Sunset Key island, featuring crystalline turquoise waters, private dock, lush tropical landscaping, and legendary Key West sunsets over the Gulf of Mexico.',
      price: 'From $8M',
      image: keywestHome
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % propertyShowcase.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + propertyShowcase.length) % propertyShowcase.length);
  };

  return (
    <section id="florida" className="py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-luxury-heading mb-6">
            The Pinnacle of 
            <span className="text-gold-primary"> Opulent Living</span>
          </h2>
          <p className="text-xl text-navy-medium max-w-3xl mx-auto leading-relaxed">
            Invest in sun-kissed paradises where luxury meets opportunity – 
            perfect for vacations or high-yield investment returns.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              className="card-luxury text-center p-8 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <highlight.icon className="text-navy-deep text-2xl" />
              </div>
              
              <div className="text-4xl font-bold text-gold-primary font-luxury mb-2">
                {highlight.stat}
              </div>
              <div className="text-sm text-navy-medium mb-4">
                {highlight.statLabel}
              </div>
              
              <h3 className="text-xl font-semibold text-luxury-primary mb-3 font-luxury">
                {highlight.title}
              </h3>
              <p className="text-navy-medium leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Property Showcase */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-semibold text-center text-luxury-primary mb-12 font-luxury">
            Exclusive Property Portfolio
          </h3>

          <div className="relative overflow-hidden rounded-2xl shadow-luxury">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                className="relative h-[500px] lg:h-[600px]"
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={propertyShowcase[currentSlide].image}
                  alt={propertyShowcase[currentSlide].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/20 to-transparent"></div>
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                  <motion.div
                    className="max-w-2xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="text-gold-primary text-lg font-medium mb-2">
                      {propertyShowcase[currentSlide].location}
                    </div>
                    <h4 className="text-4xl font-bold text-pearl-white mb-4 font-luxury">
                      {propertyShowcase[currentSlide].title}
                    </h4>
                    <p className="text-pearl-white/80 text-lg mb-6 leading-relaxed">
                      {propertyShowcase[currentSlide].description}
                    </p>
                    <div className="text-2xl font-bold text-gold-primary font-luxury">
                      {propertyShowcase[currentSlide].price}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-luxury-primary/80 backdrop-blur-sm text-pearl-white rounded-full flex items-center justify-center hover:bg-luxury-primary hover:scale-110 transition-all duration-300"
            >
              <FiChevronLeft size={20} />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-luxury-primary/80 backdrop-blur-sm text-pearl-white rounded-full flex items-center justify-center hover:bg-luxury-primary hover:scale-110 transition-all duration-300"
            >
              <FiChevronRight size={20} />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
              {propertyShowcase.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-gold-primary scale-125' 
                      : 'bg-pearl-white/50 hover:bg-pearl-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-navy-medium mb-8 text-lg">
            Discover why Florida is the preferred destination for discerning global investors
          </p>
          <motion.button
            className="btn-luxury-outline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Available Properties
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyFlorida;