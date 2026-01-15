import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Anonymous Client',
      location: 'Dubai, UAE',
      property: 'Miami Beach Penthouse',
      quote: 'The seamless experience from Dubai to Miami exceeded all our expectations. Every detail was meticulously handled, allowing us to focus on enjoying our new oceanfront sanctuary.',
      rating: 5,
      avatar: 'H.A.'
    },
    {
      name: 'Anonymous Client', 
      location: 'London, UK',
      property: 'Palm Beach Estate',
      quote: 'As European investors, navigating U.S. real estate seemed daunting. Florida Elite Concierge transformed complexity into simplicity with their unparalleled expertise and dedication.',
      rating: 5,
      avatar: 'R.S.'
    },
    {
      name: 'Anonymous Client',
      location: 'Paris, France',
      property: 'Key West Waterfront',
      quote: 'From legal documentation to interior design, their white-glove service created our perfect Florida retreat. The investment returns have been exceptional beyond our projections.',
      rating: 5,
      avatar: 'M.L.'
    },
    {
      name: 'Anonymous Client',
      location: 'Riyadh, Saudi Arabia',
      property: 'Coral Gables Mansion',
      quote: 'Their understanding of Middle Eastern cultural preferences and American real estate law created a perfect bridge for our family\'s luxury property acquisition.',
      rating: 5,
      avatar: 'A.M.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gradient-hero">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-luxury-heading text-pearl-white mb-6">
            What Our 
            <span className="text-gold-primary"> Elite Clients Say</span>
          </h2>
          <p className="text-xl text-pearl-white/80 max-w-3xl mx-auto leading-relaxed">
            Discover why discerning investors from across the globe trust us with their 
            most significant real estate acquisitions.
          </p>
          <p className="text-sm text-gold-light mt-4 italic">
            *All testimonials anonymized for client privacy
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              className="card-luxury bg-pearl-white/10 backdrop-blur-sm p-8 lg:p-12 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stars */}
              <div className="flex justify-center mb-8">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, index) => (
                  <FiStar 
                    key={index} 
                    className="text-gold-primary text-2xl fill-current mr-1" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl lg:text-2xl text-pearl-white leading-relaxed mb-8 italic font-light">
                "{testimonials[currentTestimonial].quote}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-navy-deep font-bold text-lg">
                    {testimonials[currentTestimonial].avatar}
                  </span>
                </div>
                <div className="text-left">
                  <div className="text-pearl-white font-semibold text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gold-light text-sm">
                    {testimonials[currentTestimonial].location}
                  </div>
                  <div className="text-pearl-white/60 text-sm">
                    {testimonials[currentTestimonial].property}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-12 h-12 bg-luxury-primary/80 backdrop-blur-sm text-pearl-white rounded-full flex items-center justify-center hover:bg-luxury-primary hover:scale-110 transition-all duration-300"
          >
            <FiChevronLeft size={20} />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-12 h-12 bg-luxury-primary/80 backdrop-blur-sm text-pearl-white rounded-full flex items-center justify-center hover:bg-luxury-primary hover:scale-110 transition-all duration-300"
          >
            <FiChevronRight size={20} />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonial 
                  ? 'bg-gold-primary scale-125' 
                  : 'bg-pearl-white/30 hover:bg-pearl-white/60'
              }`}
            />
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          className="grid md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-pearl-white/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-primary font-luxury mb-2">98%</div>
            <div className="text-pearl-white/80 text-sm">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-primary font-luxury mb-2">$2.5B</div>
            <div className="text-pearl-white/80 text-sm">Properties Sold</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-primary font-luxury mb-2">45</div>
            <div className="text-pearl-white/80 text-sm">Days Avg. Closing</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-primary font-luxury mb-2">24/7</div>
            <div className="text-pearl-white/80 text-sm">Concierge Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;