import { motion } from 'motion/react';
import { Box, Code2, Globe, Palette, Database, Shield } from 'lucide-react';

const skillGroup = [
  { name: 'Frontend', icon: Code2, skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'] },
  { name: 'Backend', icon: Database, skills: ['Node.js', 'PostgreSQL', 'Redis', 'GraphQL'] },
  { name: 'UI/UX', icon: Palette, skills: ['Figma', 'Prototyping', 'Motion Design', 'Typography'] },
  { name: 'Cloud', icon: Globe, skills: ['AWS', 'Docker', 'Vercel', 'Netlify'] },
  { name: 'Core', icon: Box, skills: ['Data Structures', 'Algorithms', 'System Design', 'Git'] },
  { name: 'Security', icon: Shield, skills: ['Auth0', 'OAuth', 'JWT', 'Encryption'] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <span className="label-style">Powers & Equipment</span>
          <h2 className="text-4xl md:text-6xl">Celestial Constellations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {skillGroup.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
              className="relative p-8 glass-card group !rounded-sm"
            >
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                  <group.icon size={24} className="text-accent-blue/60" />
                  <span className="text-[10px] opacity-20 font-mono">#{groupIndex + 1}</span>
                </div>
                
                <div className="space-y-6">
                  <h3 className="text-2xl font-serif italic text-white/90">{group.name}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {group.skills.map(skill => (
                      <span key={skill} className="text-[11px] uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
