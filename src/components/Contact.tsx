import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from 'react-icons/fi';
import { toast } from '@/hooks/use-toast';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
}

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>();

  const countries = [
    'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
    'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Netherlands', 
    'Switzerland', 'Monaco', 'Other'
  ];

  const onSubmit = async (data: ContactForm) => {
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', data);
      setIsSubmitted(true);
      reset();
      
      toast({
        title: "Consultation Request Received",
        description: "Our concierge team will contact you within 24 hours.",
      });

      // Reset success state after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-subtle">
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
            Connect with Your Personal 
            <span className="text-gold-primary"> Concierge Today</span>
          </h2>
          <p className="text-xl text-navy-medium max-w-3xl mx-auto leading-relaxed">
            Begin your journey to Florida luxury living with a personalized consultation 
            tailored to your investment goals and lifestyle preferences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            className="card-luxury p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {!isSubmitted ? (
              <>
                <h3 className="text-2xl font-semibold text-luxury-primary mb-6 font-luxury">
                  Request Private Consultation
                </h3>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-navy-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-gold-primary focus:border-transparent transition-all duration-300"
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-navy-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: 'Invalid email address'
                        }
                      })}
                      type="email"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-gold-primary focus:border-transparent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-navy-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-gold-primary focus:border-transparent transition-all duration-300"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  {/* Country */}
                  <div>
                    <label className="block text-sm font-medium text-navy-medium mb-2">
                      Country/Region *
                    </label>
                    <select
                      {...register('country', { required: 'Please select your country' })}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-gold-primary focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select your country</option>
                      {countries.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                    {errors.country && (
                      <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-navy-medium mb-2">
                      Property Preferences & Requirements
                    </label>
                    <textarea
                      {...register('message')}
                      rows={4}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-gold-primary focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your ideal Florida property, budget range, timeline, and any specific requirements..."
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-luxury disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-navy-deep border-t-transparent mr-2"></div>
                        Sending Request...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <FiSend className="mr-2" />
                        Request Consultation
                      </div>
                    )}
                  </motion.button>
                </form>
              </>
            ) : (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-20 h-20 bg-gradient-luxury rounded-full flex items-center justify-center mx-auto mb-6">
                  <FiCheck className="text-navy-deep text-3xl" />
                </div>
                <h3 className="text-2xl font-semibold text-luxury-primary mb-4 font-luxury">
                  Request Received!
                </h3>
                <p className="text-navy-medium leading-relaxed">
                  Thank you for your interest. Our concierge team will review your requirements 
                  and contact you within 24 hours to schedule your personalized consultation.
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Contact Details */}
            <div className="card-luxury p-8">
              <h3 className="text-2xl font-semibold text-luxury-primary mb-6 font-luxury">
                Direct Contact
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center">
                    <FiMail className="text-navy-deep text-xl" />
                  </div>
                  <div>
                    <div className="text-sm text-navy-medium">Email</div>
                    <a 
                      href="mailto:sannie@floridaeliteconcierge.com"
                      className="text-luxury-primary hover:text-gold-primary transition-colors duration-300 font-medium"
                    >
                      sannie@floridaeliteconcierge.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center">
                    <FiPhone className="text-navy-deep text-xl" />
                  </div>
                  <div>
                    <div className="text-sm text-navy-medium">Phone</div>
                    <a 
                      href="tel:+18609902447"
                      className="text-luxury-primary hover:text-gold-primary transition-colors duration-300 font-medium"
                    >
                      +1 (860) 990-2447
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center">
                    <FiMapPin className="text-navy-deep text-xl" />
                  </div>
                  <div>
                    <div className="text-sm text-navy-medium">Headquarters</div>
                    <div className="text-luxury-primary font-medium">
                      Miami Beach, Florida
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="card-luxury p-8">
              <h3 className="text-xl font-semibold text-luxury-primary mb-4 font-luxury">
                Availability
              </h3>
              <div className="space-y-3 text-navy-medium">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 7:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">By Appointment</span>
                </div>
                <div className="pt-3 border-t border-border text-sm text-gold-primary">
                  Emergency concierge support available 24/7
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="card-luxury p-8 bg-gradient-sunset text-center">
              <h3 className="text-xl font-semibold text-pearl-white mb-4 font-luxury">
                Prefer to Talk?
              </h3>
              <p className="text-pearl-white/80 mb-6 leading-relaxed">
                Schedule a direct call with our senior concierge specialist
              </p>
              <motion.a
                href="tel:+18609902447"
                className="btn-luxury-outline border-pearl-white text-pearl-white hover:bg-pearl-white hover:text-navy-deep"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiPhone className="mr-2" />
                Call Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;