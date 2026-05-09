import { motion } from 'motion/react';

export default function Introduction() {
  return (
    <section id="about" className="relative min-h-[80vh] py-32 px-6 flex items-center justify-center overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      <motion.div 
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-40 top-1/4 w-96 h-96 border border-white/5 rounded-full blur-sm" 
      />

      <div className="max-w-4xl mx-auto text-center space-y-16 relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="space-y-6"
        >
          <span className="label-style opacity-60">System Entry / Profile</span>
          <h2 className="text-5xl md:text-8xl italic font-serif leading-tight">Introduction</h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-white/60 text-xl md:text-2xl leading-[1.8] font-light text-center max-w-3xl mx-auto"
        >
          <p className="hover:text-white/80 transition-colors duration-500">
            I am a Computer Science Engineering student specializing in <span className="text-white font-medium">Cyber Security and Digital Forensics</span> at VIT Bhopal University. 
            I am interested in software development, full stack development, AI/ML, and cybersecurity, with a focus on building 
            real-world projects and strengthening problem-solving skills. I am passionate about learning new technologies 
            and applying them to create secure and impactful solutions.
          </p>
        </motion.div>

        <motion.div 
           initial={{ width: 0 }}
           whileInView={{ width: "100px" }}
           viewport={{ once: true }}
           className="h-[1px] bg-white/20 mx-auto"
        />
      </div>
    </section>
  );
}
