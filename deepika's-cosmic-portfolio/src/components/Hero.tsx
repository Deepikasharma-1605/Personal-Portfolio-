import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 200], [0.4, 0]);
  const scale = useTransform(scrollY, [0, 200], [1, 0.8]);
  const yTranslate = useTransform(scrollY, [0, 200], [0, 40]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Interactive Background Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[800px] h-[800px] bg-accent-blue/10 rounded-full blur-[120px] -z-10" 
      />

      {/* Orbit Containers with different rotation speeds */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute border border-white/[0.03] rounded-full w-[400px] h-[400px] md:w-[600px] md:h-[600px] -z-10 pointer-events-none"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute border border-white/[0.02] rounded-full w-[600px] h-[600px] md:w-[900px] md:h-[900px] -z-10 pointer-events-none"
      />
      
      <div className="text-center max-w-7xl px-4 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h1 className="text-[80px] sm:text-[120px] md:text-[200px] leading-[0.75] font-serif italic tracking-[-0.05em] text-glow select-none">
            Deepika
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="text-[14px] md:text-[16px] font-sans text-white/40 max-w-2xl mx-auto leading-relaxed mt-20 md:mt-24 tracking-wide"
        >
          <div className="hover:text-white/70 transition-colors cursor-default">
            A BTech CSE student at VIT Bhopal specializing in Cyber Security and Digital Forensics, with strong expertise in Full Stack Development and AI/ML. Focused on building secure, scalable, and intelligent digital solutions to solve real-world problems.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="pt-24 flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center"
        >
          <button 
            onClick={() => document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' })}
            className="nav-link-style group hover:text-accent-blue transition-all"
          >
            <span className="inline-block transform group-hover:-translate-y-1 transition-transform">
              [ Exploration Logs ]
            </span>
          </button>
          <button 
             onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="nav-link-style group hover:text-accent-blue transition-all"
          >
             <span className="inline-block transform group-hover:-translate-y-1 transition-transform">
              [ Establish Signal ]
            </span>
          </button>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity, scale, y: yTranslate }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
