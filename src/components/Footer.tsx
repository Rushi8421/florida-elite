import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowUp, FiLinkedin, FiInstagram, FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-primary text-pearl-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <motion.div
              className="font-luxury text-3xl font-bold text-gold-primary mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Florida Elite Concierge
            </motion.div>
            <p className="text-pearl-white/80 leading-relaxed mb-6 max-w-md">
              Your premier partner for luxury Florida real estate acquisitions. 
              Specializing in seamless transactions for discerning global investors 
              from Europe and the Middle East.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="w-10 h-10 bg-gold-primary/20 rounded-full flex items-center justify-center hover:bg-gold-primary hover:text-navy-deep transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiLinkedin size={18} />
              </motion.a>
              <motion.a
                href="#"
                className="w-10 h-10 bg-gold-primary/20 rounded-full flex items-center justify-center hover:bg-gold-primary hover:text-navy-deep transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiInstagram size={18} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gold-primary mb-4 font-luxury">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'About Us', to: 'about' },
                { name: 'Services', to: 'services' },
                { name: 'Why Florida', to: 'florida' },
                { name: 'Testimonials', to: 'testimonials' },
                { name: 'Contact', to: 'contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={800}
                    className="text-pearl-white/80 hover:text-gold-primary transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gold-primary mb-4 font-luxury">
              Contact
            </h3>
            <div className="space-y-3">
              <a 
                href="mailto:sannie@floridaeliteconcierge.com"
                className="flex items-center text-pearl-white/80 hover:text-gold-primary transition-colors duration-300"
              >
                <FiMail className="mr-3 text-sm" />
                sannie@floridaeliteconcierge.com
              </a>
              <a 
                href="tel:+18609902447"
                className="flex items-center text-pearl-white/80 hover:text-gold-primary transition-colors duration-300"
              >
                <FiPhone className="mr-3 text-sm" />
                +1 (860) 990-2447
              </a>
              <div className="text-pearl-white/60 text-sm mt-4">
                <div>Miami Beach, Florida</div>
                <div>Serving clients globally</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-pearl-white/20">
        <div className="container mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-pearl-white/60 text-sm mb-4 md:mb-0">
              © {currentYear} Florida Elite Concierge. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <a 
                href="#" 
                className="text-pearl-white/60 hover:text-gold-primary text-sm transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="text-pearl-white/60 hover:text-gold-primary text-sm transition-colors duration-300"
              >
                Terms of Service
              </a>
              
              {/* Back to Top */}
              <motion.button
                onClick={scrollToTop}
                className="w-10 h-10 bg-gold-primary/20 rounded-full flex items-center justify-center hover:bg-gold-primary hover:text-navy-deep transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Back to top"
              >
                <FiArrowUp size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;