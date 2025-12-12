import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';

const InfiniteCarousel = ({ items }) => {
  const baseVelocity = -0.5;
  const [velocity, setVelocity] = useState(baseVelocity);
  const x = useMotionValue(0);
  const isDragging = useRef(false);

  useAnimationFrame((t, delta) => {
    if (!isDragging.current) {
      let moveBy = velocity * (delta / 16);
      let currentX = x.get();
      x.set(currentX + moveBy);
      
      // Loop the carousel
      const itemWidth = 320;
      const totalWidth = items.length * itemWidth;
      if (currentX <= -totalWidth) {
        x.set(0);
      } else if (currentX >= 0) {
        x.set(-totalWidth);
      }
    }
  });

  const itemWidth = 320;

  return (
    <div className="overflow-hidden py-8" style={{ width: '100%' }}>
      <motion.div
        className="flex gap-6"
        style={{
          x: x,
          transform: `translateX(${wrap(0, -totalWidth, x.get())}px)`
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragStart={() => {
          isDragging.current = true;
          setVelocity(0);
        }}
        onDragEnd={(e, info) => {
          isDragging.current = false;
          setVelocity(info.velocity.x > 0 ? 1 : -1);
          setTimeout(() => setVelocity(baseVelocity), 2000);
        }}
      >
        {[...items, ...items, ...items].map((item, index) => (
          <motion.div
            key={index}
            className="flex-shrink-0 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing"
            style={{
              width: `${itemWidth}px`,
              height: '400px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}
            whileHover={{
              scale: 1.05,
              rotateY: 5,
              rotateX: 5,
              transition: { duration: 0.3 }
            }}
          >
            <div
              className="w-full h-full relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${item.gradient[0]} 0%, ${item.gradient[1]} 100%)`
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                draggable="false"
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-6"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                }}
              >
                <h3 className="text-white text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white text-sm opacity-90">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default InfiniteCarousel;