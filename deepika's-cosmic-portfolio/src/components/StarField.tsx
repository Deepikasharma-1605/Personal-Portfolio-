import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: string;
  duration: string;
}

export default function StarField() {
  const [layers, setLayers] = useState<{ id: number; stars: Star[]; speed: number }[]>([]);

  useEffect(() => {
    const generateLayer = (count: number, speed: number, id: number) => ({
      id,
      speed,
      stars: Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.5,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 3 + 2}s`,
      }))
    });

    setLayers([
      generateLayer(80, 0.05, 1),
      generateLayer(50, 0.1, 2),
      generateLayer(30, 0.2, 3),
    ]);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#020205]">
      {/* Nebulas */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-900/40 rounded-full blur-[80px] mix-blend-screen opacity-10" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-purple-900/40 rounded-full blur-[80px] mix-blend-screen opacity-10" />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-overlay z-0 opacity-10" />
      
      {/* Parallax Star Layers */}
      {layers.map((layer) => (
        <motion.div
          key={layer.id}
          className="absolute inset-0"
          animate={{
            y: [0, -20, 0],
            x: [0, -10, 0]
          }}
          transition={{
            duration: 20 / layer.speed,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {layer.stars.map((star) => (
            <div
              key={star.id}
              className="star"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: 0.2 + (layer.id * 0.2),
                // @ts-ignore
                '--delay': star.delay,
                '--duration': star.duration,
              }}
            />
          ))}
        </motion.div>
      ))}

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 opacity-20">
         {Array.from({ length: 15 }).map((_, i) => (
           <motion.div
            key={i}
            className="absolute rounded-full bg-white/20 blur-sm"
            initial={{ 
              x: `${Math.random() * 100}%`, 
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 2 
            }}
            animate={{
              y: ['0%', '100%'],
              x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: Math.random() * 30 + 30,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ width: '4px', height: '4px' }}
           />
         ))}
      </div>
    </div>
  );
}
