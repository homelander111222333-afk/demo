import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Sparkles, Heart, Award } from 'lucide-react';
import FloatingFruits from '../components/animations/FloatingFruits';
import MagnetButton from '../components/animations/MagnetButton';
import InfiniteCarousel from '../components/animations/InfiniteCarousel';
import ScrollReveal from '../components/animations/ScrollReveal';

const Home = () => {
  const juiceProducts = [
    {
      title: 'Strawberry Delight',
      description: 'Fresh strawberries blended to perfection',
      image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc2NTU0Nzc5M3ww&ixlib=rb-4.1.0&q=85',
      gradient: ['#CB53B2', '#A72703']
    },
    {
      title: 'Orange Burst',
      description: 'Citrus explosion in every sip',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc2NTU0Nzc5M3ww&ixlib=rb-4.1.0&q=85',
      gradient: ['#A72703', '#FFE797']
    },
    {
      title: 'Green Vitality',
      description: 'Nutrient-packed green smoothie',
      image: 'https://images.unsplash.com/photo-1623123093799-70a72826e167?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc2NTU0Nzc5M3ww&ixlib=rb-4.1.0&q=85',
      gradient: ['#84994F', '#A3B86C']
    },
    {
      title: 'Tropical Mix',
      description: 'Exotic fruits from paradise',
      image: 'https://images.unsplash.com/photo-1626201339405-e3912075c1d2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxmcmVzaCUyMGp1aWNlfGVufDB8fHx8MTc2NTU0Nzc5M3ww&ixlib=rb-4.1.0&q=85',
      gradient: ['#FFE797', '#CB53B2']
    },
    {
      title: 'Berry Blast',
      description: 'Mixed berries for antioxidant boost',
      image: 'https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg',
      gradient: ['#CB53B2', '#84994F']
    }
  ];

  const features = [
    {
      icon: Droplets,
      title: '100% Fresh',
      description: 'No preservatives, just pure fruit goodness'
    },
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description: 'Handpicked fruits from local farms'
    },
    {
      icon: Heart,
      title: 'Healthy Choice',
      description: 'Packed with vitamins and nutrients'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for excellence in taste'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <FloatingFruits />
        
        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #FFE797 0%, #84994F 50%, #CB53B2 100%)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1
              className="text-6xl md:text-8xl font-bold mb-6"
              style={{ color: 'white', textShadow: '2px 4px 8px rgba(0,0,0,0.3)' }}
            >
              Juice Factory Café
            </h1>
            <p
              className="text-2xl md:text-3xl mb-8"
              style={{ color: 'rgba(255,255,255,0.95)' }}
            >
              Fresh. Natural. Delicious.
            </p>
            <p
              className="text-lg md:text-xl mb-12 max-w-2xl mx-auto"
              style={{ color: 'rgba(255,255,255,0.9)' }}
            >
              Experience the pure taste of nature with our handcrafted juices,
              made fresh daily from the finest organic fruits.
            </p>
            <MagnetButton>
              Explore Our Menu
            </MagnetButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-2"
            style={{ borderColor: 'white' }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'white' }}
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Infinite Carousel Section */}
      <section className="py-20" style={{ background: '#f8f9fa' }}>
        <ScrollReveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
            <h2
              className="text-5xl font-bold text-center mb-4"
              style={{ color: '#84994F' }}
            >
              Our Signature Juices
            </h2>
            <p className="text-xl text-center" style={{ color: '#666' }}>
              Drag to explore our delicious collection
            </p>
          </div>
        </ScrollReveal>
        <InfiniteCarousel items={juiceProducts} />
      </section>

      {/* Features Section */}
      <section className="py-20" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2
              className="text-5xl font-bold text-center mb-16"
              style={{ color: '#84994F' }}
            >
              Why Choose Us
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  className="p-8 rounded-2xl text-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(132, 153, 79, 0.1) 0%, rgba(255, 231, 151, 0.1) 100%)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                  }}
                  whileHover={{
                    y: -10,
                    boxShadow: '0 8px 30px rgba(132, 153, 79, 0.2)',
                    transition: { duration: 0.3 }
                  }}
                >
                  <feature.icon
                    className="w-16 h-16 mx-auto mb-4"
                    style={{ color: '#84994F' }}
                  />
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ color: '#333' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-lg" style={{ color: '#666' }}>
                    {feature.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20"
        style={{
          background: 'linear-gradient(135deg, #84994F 0%, #A3B86C 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-white mb-6">
              Ready to Refresh?
            </h2>
            <p className="text-xl text-white mb-10 opacity-90">
              Visit us today and experience the difference of truly fresh juice
            </p>
            <MagnetButton>
              Find Us Now
            </MagnetButton>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ background: '#1a1a1a' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-white text-lg mb-4">
              © 2025 Juice Factory Café. All rights reserved.
            </p>
            <p className="text-gray-400">
              Made with love and fresh fruits
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;