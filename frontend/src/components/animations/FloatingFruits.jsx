import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Cherry, Citrus, Beef } from 'lucide-react';

const FloatingFruits = () => {
  const fruits = [
    { Icon: Apple, color: '#A72703', delay: 0, x: 100, y: 200 },
    { Icon: Cherry, color: '#CB53B2', delay: 0.5, x: 300, y: 100 },
    { Icon: Citrus, color: '#FFE797', delay: 1, x: 500, y: 150 },
    { Icon: Apple, color: '#84994F', delay: 1.5, x: 700, y: 250 },
    { Icon: Cherry, color: '#A72703', delay: 2, x: 200, y: 400 },
    { Icon: Citrus, color: '#CB53B2', delay: 2.5, x: 600, y: 350 }
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {fruits.map((fruit, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${(fruit.x / 800) * 100}%`,
            top: `${(fruit.y / 500) * 100}%`
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [-15, 15, -15]
          }}
          transition={{
            duration: 4 + index * 0.5,
            repeat: Infinity,
            delay: fruit.delay,
            ease: 'easeInOut'
          }}
        >
          <fruit.Icon
            className="w-12 h-12 opacity-20"
            style={{ color: fruit.color }}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingFruits;