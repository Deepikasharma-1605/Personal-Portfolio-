import { motion } from 'motion/react';
import TiltCard from './TiltCard';

const educationData = [
  {
    title: 'VIT Bhopal University',
    subtitle: 'B.Tech (CSE - Cyber Security & Digital Forensics)',
    detail: 'CGPA: 9.1',
    label: 'College'
  },
  {
    title: 'T.I.T Senior Secondary School',
    subtitle: 'Class 12th Standard',
    detail: 'Percentage: 92.6',
    label: 'Schooling'
  },
  {
    title: 'T.I.T Senior Secondary School',
    subtitle: 'Class 10th Standard',
    detail: 'Percentage: 95.4',
    label: 'Schooling'
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-24">
        <div className="text-center space-y-4">
          <span className="label-style">Mission Data / History</span>
          <h2 className="text-4xl md:text-6xl italic">Education</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {educationData.map((edu, index) => (
            <TiltCard key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-10 !rounded-sm space-y-6 hover:bg-white/[0.08] transition-all group flex flex-col justify-between h-full relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-accent-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-sm -z-10" />
                
                <div className="space-y-4">
                  <span className="label-style !text-[8px] opacity-40">{edu.label}</span>
                  <h3 className="text-3xl font-serif italic text-white/90 leading-tight translate-z-20">{edu.title}</h3>
                  <p className="text-white/40 text-[14px] font-light leading-relaxed">{edu.subtitle}</p>
                </div>
                
                <div className="pt-6 border-t border-white/5">
                  <p className="text-accent-blue font-mono text-base tracking-widest">{edu.detail}</p>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
