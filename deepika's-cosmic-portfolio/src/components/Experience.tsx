import { motion } from 'motion/react';

const experiences = [
  {
    period: '2023 - Present',
    role: 'Senior Frontend Navigator',
    company: 'Galaxy Tech Solutions',
    description: 'Leading the development of complex mission control dashboards and planet-scale web applications.',
  },
  {
    period: '2021 - 2023',
    role: 'Full Stack Pilot',
    company: 'Nebula Startups',
    description: 'Developed and launched multiple high-performance web platforms for interstellar commerce.',
  },
  {
    period: '2019 - 2021',
    role: 'Junior Systems Scout',
    company: 'Asteroid Labs',
    description: 'Assisted in the architectural design of distributed systems and core data APIs.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-20">
        <div className="text-center space-y-4">
          <span className="label-style">Mission Log / Origin</span>
          <h2 className="text-4xl md:text-6xl italic">The journey across space-time.</h2>
        </div>

        <div className="relative space-y-4">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 -translate-x-1/2 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className="glass-card p-6 !rounded-sm space-y-4 hover:bg-white/[0.05] transition-colors group">
                  <div className="flex justify-between items-center md:block space-y-1">
                    <span className="text-accent-blue font-mono text-[9px] tracking-[2px]">{exp.period}</span>
                    <h3 className="text-xl font-serif italic text-white/90">{exp.role}</h3>
                  </div>
                  <p className="text-white/40 text-xs font-light tracking-wide uppercase">{exp.company}</p>
                  <p className="text-white/30 text-[13px] leading-relaxed font-light">{exp.description}</p>
                </div>
              </div>
              <div className="hidden md:block w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
