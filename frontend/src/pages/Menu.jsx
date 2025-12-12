import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import ScrollReveal from '../components/animations/ScrollReveal';
import MagnetButton from '../components/animations/MagnetButton';

const Menu = () => {
  const menuCategories = [
    {
      name: 'Classic Juices',
      color: '#A72703',
      items: [
        { name: 'Fresh Orange', price: '$5.99', description: 'Pure squeezed orange juice' },
        { name: 'Apple Cider', price: '$6.49', description: 'Crisp apple goodness' },
        { name: 'Carrot Blend', price: '$5.49', description: 'Sweet and nutritious' },
        { name: 'Grape Delight', price: '$6.99', description: 'Rich purple grape juice' }
      ]
    },
    {
      name: 'Premium Blends',
      color: '#CB53B2',
      items: [
        { name: 'Tropical Paradise', price: '$7.99', description: 'Mango, pineapple, passion fruit' },
        { name: 'Berry Fusion', price: '$8.49', description: 'Strawberry, blueberry, raspberry' },
        { name: 'Green Machine', price: '$7.49', description: 'Kale, spinach, apple, cucumber' },
        { name: 'Citrus Burst', price: '$7.99', description: 'Orange, grapefruit, lemon' }
      ]
    },
    {
      name: 'Superfood Smoothies',
      color: '#84994F',
      items: [
        { name: 'Acai Bowl Blend', price: '$9.99', description: 'Acai, banana, granola, honey' },
        { name: 'Protein Power', price: '$10.49', description: 'Protein powder, berries, almond milk' },
        { name: 'Detox Green', price: '$8.99', description: 'Spirulina, chia, cucumber, mint' },
        { name: 'Immunity Boost', price: '$9.49', description: 'Turmeric, ginger, orange, carrot' }
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #FFE797 0%, #84994F 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Menu
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-white opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Handcrafted juices and smoothies made fresh to order
          </motion.p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20" style={{ background: '#f8f9fa' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {menuCategories.map((category, categoryIndex) => (
            <ScrollReveal key={categoryIndex} delay={categoryIndex * 0.1}>
              <div className="mb-16">
                <div className="flex items-center mb-8">
                  <Sparkles className="w-8 h-8 mr-3" style={{ color: category.color }} />
                  <h2 className="text-4xl font-bold" style={{ color: category.color }}>
                    {category.name}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      className="p-6 rounded-xl"
                      style={{
                        background: 'white',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                      }}
                      whileHover={{
                        y: -5,
                        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                        transition: { duration: 0.3 }
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-bold" style={{ color: '#333' }}>
                          {item.name}
                        </h3>
                        <span className="text-2xl font-bold" style={{ color: category.color }}>
                          {item.price}
                        </span>
                      </div>
                      <p className="text-lg" style={{ color: '#666' }}>
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #CB53B2 0%, #A72703 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-5xl font-bold text-white mb-6">
              Can't Decide?
            </h2>
            <p className="text-xl text-white mb-10 opacity-90">
              Our friendly staff can help you choose the perfect juice for your taste
            </p>
            <MagnetButton>
              Contact Us
            </MagnetButton>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Menu;