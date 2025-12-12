import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Calendar, Gift, Truck } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import MagnetButton from '../components/animations/MagnetButton';

const Services = () => {
  const services = [
    {
      icon: ShoppingBag,
      title: 'Dine-In Experience',
      description: 'Enjoy your fresh juice in our cozy café with comfortable seating and free WiFi.',
      features: ['Comfortable seating', 'Free WiFi', 'Relaxing ambiance', 'Outdoor patio']
    },
    {
      icon: Truck,
      title: 'Delivery Service',
      description: 'Get your favorite juices delivered fresh to your doorstep within 30 minutes.',
      features: ['30-min delivery', 'Temperature controlled', 'No minimum order', 'Track your order']
    },
    {
      icon: Calendar,
      title: 'Subscription Plans',
      description: 'Subscribe to our weekly juice cleanse programs and save up to 20%.',
      features: ['Weekly delivery', 'Custom plans', '20% discount', 'Flexible scheduling']
    },
    {
      icon: Gift,
      title: 'Catering & Events',
      description: 'Make your event special with our juice bar catering service.',
      features: ['Custom menus', 'Professional staff', 'Equipment provided', 'Event planning']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #84994F 0%, #A3B86C 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Freshness delivered in every way possible
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="p-8 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(132, 153, 79, 0.05) 0%, rgba(255, 231, 151, 0.05) 100%)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                  }}
                  whileHover={{
                    y: -10,
                    boxShadow: '0 8px 30px rgba(132, 153, 79, 0.15)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <service.icon className="w-16 h-16 mb-6" style={{ color: '#84994F' }} />
                  <h3 className="text-3xl font-bold mb-4" style={{ color: '#333' }}>
                    {service.title}
                  </h3>
                  <p className="text-lg mb-6" style={{ color: '#666' }}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-lg" style={{ color: '#666' }}>
                        <span className="w-2 h-2 rounded-full mr-3" style={{ background: '#84994F' }} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20" style={{ background: '#f8f9fa' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-center mb-16" style={{ color: '#84994F' }}>
              Subscription Plans
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Daily Fresh', price: '$99', period: '/month', juices: '5 juices/week' },
              { name: 'Health Pro', price: '$179', period: '/month', juices: '10 juices/week' },
              { name: 'Wellness Plus', price: '$299', period: '/month', juices: 'Unlimited' }
            ].map((plan, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="p-8 rounded-2xl text-center"
                  style={{
                    background: index === 1 ? 'linear-gradient(135deg, #84994F 0%, #A3B86C 100%)' : 'white',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    color: index === 1 ? 'white' : '#333'
                  }}
                  whileHover={{
                    y: -10,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-xl">{plan.period}</span>
                  </div>
                  <p className="text-xl mb-8">{plan.juices}</p>
                  <MagnetButton className={index === 1 ? 'bg-white text-[#84994F]' : ''}>
                    Choose Plan
                  </MagnetButton>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;