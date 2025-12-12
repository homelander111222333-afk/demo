import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Eye, Trophy } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import FloatingFruits from '../components/animations/FloatingFruits';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide the freshest, most delicious juices while promoting healthy living and sustainability.'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become the leading juice café chain known for quality, innovation, and customer satisfaction.'
    },
    {
      icon: Users,
      title: 'Our Team',
      description: 'A passionate group of health enthusiasts dedicated to crafting perfect juice blends.'
    },
    {
      icon: Trophy,
      title: 'Our Achievement',
      description: 'Multiple awards for best juice bar and customer service excellence since 2020.'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <FloatingFruits />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #FFE797 0%, #84994F 100%)'
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Us
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Crafting fresh experiences since 2020
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6" style={{ color: '#84994F' }}>
                  Our Story
                </h2>
                <p className="text-lg mb-4" style={{ color: '#666' }}>
                  Juice Factory Café was born from a simple belief: everyone deserves access to 
                  fresh, nutritious, and delicious juices made from the finest ingredients.
                </p>
                <p className="text-lg mb-4" style={{ color: '#666' }}>
                  What started as a small juice stand has grown into a beloved café, serving 
                  thousands of happy customers who share our passion for healthy living.
                </p>
                <p className="text-lg" style={{ color: '#666' }}>
                  Today, we continue to innovate with new flavors while staying true to our 
                  core values of freshness, quality, and sustainability.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.1)' }}>
                <img
                  src="https://images.unsplash.com/photo-1619241638225-14d56e47ae64?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3MjQyMTd8MHwxfHNlYXJjaHwxfHxmcnVpdCUyMHNwbGFzaHxlbnwwfHx8fDE3NjU1NDc4MDZ8MA&ixlib=rb-4.1.0&q=85"
                  alt="Fresh fruits"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20" style={{ background: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-center mb-16" style={{ color: '#84994F' }}>
              What We Stand For
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="p-8 rounded-2xl"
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
                  <value.icon className="w-12 h-12 mb-4" style={{ color: '#84994F' }} />
                  <h3 className="text-2xl font-bold mb-3" style={{ color: '#333' }}>
                    {value.title}
                  </h3>
                  <p className="text-lg" style={{ color: '#666' }}>
                    {value.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;