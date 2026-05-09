import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

export default function CosmicIntro({ onComplete }: { onComplete: () => void }) {
  const [planets, setPlanets] = useState<{ id: number; x: number; y: number; size: number; gradient: string; delay: number; speed: number; zIndex: number }[]>([]);

  useEffect(() => {
    const planetConfigs = [
      { id: 1, x: -20, y: 30, size: 300, gradient: 'from-indigo-600 via-blue-900 to-black', delay: 0, speed: 3.5, zIndex: 10 },
      { id: 2, x: 110, y: 70, size: 150, gradient: 'from-purple-600 via-rose-900 to-black', delay: 0.2, speed: 3, zIndex: 5 },
      { id: 3, x: 20, y: -10, size: 200, gradient: 'from-amber-600 via-orange-900 to-black', delay: 0.4, speed: 3.2, zIndex: 8 },
      { id: 4, x: 80, y: 110, size: 100, gradient: 'from-cyan-600 via-slate-900 to-black', delay: 0.6, speed: 2.8, zIndex: 3 },
    ];
    setPlanets(planetConfigs);

    const timer = setTimeout(onComplete, 4200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="fixed inset-0 z-[200] bg-[#020205] flex items-center justify-center overflow-hidden"
    >
      {/* Distant Nebula */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 0.4 }}
        transition={{ duration: 4, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-radial from-indigo-500/20 via-transparent to-transparent blur-[120px]"
      />

      {/* Galaxy Core Reveal / Big Bang */}
      <motion.div
        initial={{ scale: 0, rotate: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 40], rotate: 90, opacity: [0, 1, 1] }}
        transition={{ duration: 4, times: [0, 0.7, 1], ease: "easeIn" }}
        className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_100px_40px_white] z-50 pointer-events-none"
      />

      {/* Cinematic Planets Crossing */}
      {planets.map((planet) => (
        <motion.div
          key={planet.id}
          initial={{ 
            x: `${planet.x}%`, 
            y: `${planet.y}%`, 
            scale: 0.5, 
            opacity: 0 
          }}
          animate={{ 
            x: `${planet.x > 50 ? -30 : 130}%`, 
            y: `${planet.y > 50 ? -30 : 130}%`,
            scale: 2,
            opacity: [0, 0.7, 0]
          }}
          transition={{ 
            duration: planet.speed, 
            delay: planet.delay,
            ease: [0.4, 0, 0.2, 1]
          }}
          className={`absolute rounded-full bg-gradient-to-br ${planet.gradient} shadow-2xl overflow-hidden`}
          style={{ width: planet.size, height: planet.size, zIndex: planet.zIndex }}
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,transparent_0%,rgba(0,0,0,0.9)_80%)]" />
        </motion.div>
      ))}

      {/* Atmospheric Text */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 3, times: [0, 0.5, 1], delay: 0.2 }}
        className="absolute bottom-24 text-[10px] uppercase tracking-[0.8em] text-white/50 font-sans font-medium"
      >
        Origin Sequence Initiated
      </motion.div>
    </motion.div>
  );
}
