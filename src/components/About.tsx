import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiGlobe, FiShield, FiAward } from 'react-icons/fi';
import luxuryOffice from '../assets/luxury-office.jpg';

const About = () => {
  const features = [
    {
      icon: FiUsers,
      title: 'Personalized Property Matching',
      description: 'Curated selections tailored to your lifestyle and investment goals'
    },
    {
      icon: FiGlobe,
      title: 'International Expertise',
      description: 'Specialized guidance for European and Middle Eastern clients'
    },
    {
      icon: FiShield,
      title: 'Legal Navigation',
      description: 'Expert guidance through U.S. real estate laws and regulations'
    },
    {
      icon: FiAward,
      title: 'White-Glove Service',
      description: 'End-to-end support from search to property management'
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-luxury-heading mb-6">
              Tailored Concierge for 
              <span className="text-gold-primary"> Discerning Buyers</span>
            </h2>
            
            <p className="text-lg text-navy-medium mb-8 leading-relaxed">
              We are the premier concierge service exclusively designed for high-net-worth 
              individuals from Europe and the Middle East seeking to acquire luxury vacation 
              homes or investment properties in Florida's most prestigious locations.
            </p>

            <p className="text-lg text-navy-medium mb-12 leading-relaxed">
              Our dedicated team understands the complexities of international real estate 
              transactions and provides unparalleled expertise, ensuring your acquisition 
              process is seamless, secure, and sophisticated.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center">
                    <feature.icon className="text-luxury-accent-foreground text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-luxury-primary mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-navy-medium text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-luxury">
              <img
                src={luxuryOffice}
                alt="Luxury real estate office consultation"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/20 to-transparent"></div>
            </div>

            {/* Floating Stats */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-card-luxury backdrop-blur-sm rounded-xl p-6 shadow-elegant border border-gold-primary/20"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-primary font-luxury">500+</div>
                <div className="text-sm text-navy-medium">Properties Sold</div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -top-6 -right-6 bg-card-luxury backdrop-blur-sm rounded-xl p-6 shadow-elegant border border-gold-primary/20"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gold-primary font-luxury">50+</div>
                <div className="text-sm text-navy-medium">Countries Served</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;