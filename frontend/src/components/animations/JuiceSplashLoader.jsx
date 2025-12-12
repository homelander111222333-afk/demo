import React from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

const JuiceSplashLoader = () => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFE797 0%, #84994F 100%)'
      }}
    >
      {/* Animated droplets */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -100,
              scale: 0.5 + Math.random() * 0.5,
              opacity: 0.3
            }}
            animate={{
              y: window.innerHeight + 100,
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut'
            }}
          >
            <Droplet
              className="w-8 h-8"
              style={{ color: i % 2 === 0 ? '#A72703' : '#CB53B2' }}
              fill={i % 2 === 0 ? '#A72703' : '#CB53B2'}
            />
          </motion.div>
        ))}
      </div>

      {/* Center splash animation */}
      <motion.div
        className="relative z-10"
        initial={{ scale: 0, rotate: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <motion.div
          className="w-32 h-32 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #CB53B2 0%, #A72703 100%)',
            boxShadow: '0 0 60px rgba(203, 83, 178, 0.6)'
          }}
        >
          <Droplet className="w-16 h-16 text-white" fill="white" />
        </motion.div>
      </motion.div>

      {/* Loading text */}
      <motion.div
        className="absolute bottom-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <p className="text-2xl font-bold" style={{ color: '#84994F' }}>
          Loading Fresh Experience...
        </p>
      </motion.div>
    </div>
  );
};

export default JuiceSplashLoader;