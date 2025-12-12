import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import MagnetButton from '../components/animations/MagnetButton';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Fresh Street', 'Juice City, JC 12345']
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543']
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@juicefactory.com', 'support@juicefactory.com']
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Fri: 7AM - 9PM', 'Sat-Sun: 8AM - 10PM']
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Show success toast
    toast.success('Message sent successfully!', {
      description: "We'll get back to you within 24 hours."
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen pt-20">
      <Toaster position="top-right" richColors />
      
      {/* Hero Section */}
      <section
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #CB53B2 0%, #A72703 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Contact Us
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            We'd love to hear from you
          </motion.p>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-20" style={{ background: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="p-6 rounded-xl text-center"
                  style={{
                    background: 'white',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                  }}
                  whileHover={{
                    y: -5,
                    boxShadow: '0 8px 30px rgba(132, 153, 79, 0.15)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <info.icon className="w-12 h-12 mx-auto mb-4" style={{ color: '#84994F' }} />
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#333' }}>
                    {info.title}
                  </h3>
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-lg" style={{ color: '#666' }}>
                      {detail}
                    </p>
                  ))}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Contact Form */}
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <motion.div
                className="p-10 rounded-2xl"
                style={{
                  background: 'white',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                }}
              >
                <h2 className="text-4xl font-bold mb-8 text-center" style={{ color: '#84994F' }}>
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-lg font-medium mb-2" style={{ color: '#333' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg text-lg transition-all duration-300"
                      style={{
                        border: '2px solid #e0e0e0',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#84994F'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-medium mb-2" style={{ color: '#333' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg text-lg transition-all duration-300"
                      style={{
                        border: '2px solid #e0e0e0',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#84994F'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-medium mb-2" style={{ color: '#333' }}>
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg text-lg transition-all duration-300"
                      style={{
                        border: '2px solid #e0e0e0',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#84994F'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-medium mb-2" style={{ color: '#333' }}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg text-lg transition-all duration-300 resize-none"
                      style={{
                        border: '2px solid #e0e0e0',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#84994F'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>
                  <div className="text-center">
                    <MagnetButton type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </MagnetButton>
                  </div>
                </form>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Contact;