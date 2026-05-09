import { motion } from 'motion/react';
import { ExternalLink, Github, Layout, Shield, Camera, Users, Utensils, Hospital, School, Dumbbell } from 'lucide-react';
import TiltCard from './TiltCard';

const projects = [
  {
    title: 'Drone Vulnerability Detection',
    description: 'A cybersecurity-focused system designed to detect GPS spoofing attacks in drones by identifying navigation anomalies and potential vulnerabilities.',
    icon: Shield,
    link: 'https://github.com/Deepikasharma-1605/Drone-Vulnerability-GPS-Spoofing-Detection',
    type: 'Security',
    github: true
  },
  {
    title: 'Deepfake Detection',
    description: 'A deep learning-based system that detects manipulated images and videos using advanced models to prevent misinformation and enhance digital security.',
    icon: Camera,
    type: 'AI/ML'
  },
  {
    title: 'Civic Snap',
    description: 'A digital platform designed to streamline civic issue reporting by allowing users to document and monitor local problems efficiently.',
    icon: Users,
    link: 'https://civic-snap-application.web.app/',
    type: 'Full Stack'
  },
  {
    title: 'Beta Coaching Academy',
    description: 'A digital solution designed for Coaching Academy to streamline student management and course delivery.',
    icon: Layout,
    link: 'https://beta-coaching-academy.web.app',
    type: 'Web App'
  },
  {
    title: 'Spice World Restaurant',
    description: 'A responsive web application developed for Restaurants and cafe\'s to showcase menu offerings and enable easy customer engagement.',
    icon: Utensils,
    link: 'https://spice-world-restaurent.web.app/',
    type: 'Responsive Design'
  },
  {
    title: 'Hospital Website',
    description: 'A web platform developed for Hospitals to streamline patient interaction, service information, and appointment scheduling.',
    icon: Hospital,
    link: 'https://aastha-hospital-bhiwani.web.app',
    type: 'Healthcare'
  },
  {
    title: 'School Management Website',
    description: 'A responsive school website for Sky High School, providing information on academics, admissions, and school activities.',
    icon: School,
    link: 'https://sky-high-school.web.app/',
    type: 'Education'
  },
  {
    title: 'Gym Website',
    description: 'A modern gym website designed to showcase services, training programs, and memberships with an engaging and user-friendly interface.',
    icon: Dumbbell,
    link: 'https://iron-reign-gym.web.app/',
    type: 'Fitness'
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-center max-w-4xl mx-auto"
        >
          <span className="label-style opacity-60">Mission Archives / Galaxies</span>
          <h2 className="text-4xl md:text-7xl italic font-serif leading-tight">Selected Projects</h2>
          <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed">
            My selected projects demonstrate strong technical skills in software development, 
            machine learning, and cybersecurity, with a focus on building scalable and impactful applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <TiltCard key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-8 group flex flex-col justify-between h-full relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <project.icon size={80} strokeWidth={1} />
                </div>
                
                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] text-accent-blue font-mono tracking-widest uppercase">[{project.type}]</span>
                    <project.icon size={20} className="text-white/40" />
                  </div>
                  
                  <h3 className="text-2xl font-serif italic text-white/90 group-hover:text-accent-blue transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-white/40 text-[14px] leading-relaxed font-light line-clamp-3 group-hover:text-white/60 transition-colors">
                    {project.description}
                  </p>
                </div>
                
                <div className="mt-10 pt-6 border-t border-white/5 flex gap-4">
                  {project.link ? (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                    >
                      {project.github ? <Github size={14} /> : <ExternalLink size={14} />}
                      {project.github ? 'View Repository' : 'Establish Link'}
                    </a>
                  ) : (
                    <span className="text-[10px] uppercase tracking-widest text-white/20 italic">
                      Frequency Offline
                    </span>
                  )}
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
