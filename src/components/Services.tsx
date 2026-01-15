import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiSearch, 
  FiFileText, 
  FiDollarSign, 
  FiHome, 
  FiTrendingUp, 
  FiSettings 
} from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: FiSearch,
      title: 'Property Search & Selection',
      description: 'Curated listings of prestigious beachfront mansions, luxury estates, and prime investment properties across Florida\'s most exclusive locations.',
      features: ['Exclusive property access', 'Market analysis', 'Investment potential assessment']
    },
    {
      icon: FiFileText,
      title: 'Legal & Documentation',
      description: 'Comprehensive guidance through U.S. real estate laws, visa requirements, and international transaction protocols with expert legal support.',
      features: ['Legal compliance', 'Document preparation', 'Regulatory guidance']
    },
    {
      icon: FiDollarSign,
      title: 'Financing & Closure',
      description: 'Strategic partnerships with premier financial institutions to secure optimal financing solutions and ensure seamless transaction closures.',
      features: ['Financing solutions', 'Bank partnerships', 'Secure transactions']
    },
    {
      icon: FiHome,
      title: 'Property Management',
      description: 'Full-service post-purchase management including maintenance, security, rental management, and concierge services for your Florida property.',
      features: ['24/7 maintenance', 'Security services', 'Rental management']
    },
    {
      icon: FiTrendingUp,
      title: 'Tax & Investment Advisory',
      description: 'Expert consultation on tax optimization strategies, investment structuring, and long-term wealth preservation through Florida real estate.',
      features: ['Tax optimization', 'Investment strategy', 'Wealth preservation']
    },
    {
      icon: FiSettings,
      title: 'Design & Renovation',
      description: 'Access to premier interior designers and architects to transform your property into a personalized luxury sanctuary reflecting your refined taste.',
      features: ['Interior design', 'Renovation services', 'Luxury customization']
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-luxury-primary">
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
            We Handle Everything – 
            <span className="text-gold-primary">You Enjoy the Opulence</span>
          </h2>
          <p className="text-xl text-pearl-white/80 max-w-3xl mx-auto leading-relaxed">
            Our comprehensive concierge service ensures every aspect of your Florida 
            real estate acquisition is managed with the utmost sophistication and attention to detail.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card-luxury bg-pearl-white/10 backdrop-blur-sm p-8 hover:bg-pearl-white/15 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-luxury rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-navy-deep text-2xl" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-pearl-white mb-4 font-luxury">
                {service.title}
              </h3>
              
              <p className="text-pearl-white/80 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex}
                    className="text-sm text-gold-light flex items-center"
                  >
                    <div className="w-1.5 h-1.5 bg-gold-primary rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-pearl-white/80 mb-8 text-lg">
            Ready to begin your Florida luxury property journey?
          </p>
          <motion.button
            className="btn-luxury"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;