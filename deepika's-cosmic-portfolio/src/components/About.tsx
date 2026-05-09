import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="relative min-h-screen py-32 px-6 flex items-center">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <span className="label-style">Target Planet / Origin</span>
            <h2 className="text-4xl md:text-7xl">The architecture of an individual.</h2>
          </div>
          
          <div className="space-y-6 text-white/50 text-[15px] leading-relaxed max-w-lg font-light">
            <p>
              I am a digital architect, dedicated to building software that feels like magic. 
              My journey began in the binary stars of logic and evolved into a passion 
              for visual interfaces that bridge the gap between human and machine.
            </p>
            <p>
              Based on the blue planet, I specialize in React, UI/UX architecture, 
              and the delicate balance of form and function. I don't just build websites; 
              I engineer universes.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 pt-8">
            {[
              { label: 'Origin', value: 'Earth' },
              { label: 'Exp', value: '3+ Y' },
              { label: 'Specialty', value: 'Systems' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-[9px] text-accent-blue uppercase tracking-widest">{stat.label}</p>
                <p className="text-sm font-sans font-medium tracking-tight opacity-80">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, type: 'spring' }}
          className="relative flex justify-center"
        >
          {/* Simulated Planet */}
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
            {/* Atmosphere/Glow */}
            <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-[40px] animate-pulse" />
            
            {/* The Planet Body */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-indigo-600 to-slate-900 shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
               {/* Surface patterns */}
               <div className="absolute top-1/4 left-1/4 w-full h-full opacity-30">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-200/20 rounded-full blur-2xl" />
                  <div className="absolute top-20 left-40 w-48 h-48 bg-white/10 rounded-full blur-3xl rotate-45" />
                  <div className="absolute bottom-20 right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
               </div>
            </div>

            {/* Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-20 border-[1px] border-white/20 rounded-[100%] rotate-[20deg] mix-blend-overlay" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-12 border-[0.5px] border-white/10 rounded-[100%] rotate-[20deg] mix-blend-overlay" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
