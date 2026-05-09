import { motion } from 'motion/react';
import { Send, Github, Twitter, Linkedin, MessageSquare } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-16"
        >
          <div className="space-y-6">
            <span className="label-style opacity-60">Establish Connection / Signal</span>
            <h2 className="text-5xl md:text-8xl italic font-serif leading-tight">Signal Station.</h2>
            <p className="text-white/40 text-lg font-light max-w-sm leading-relaxed">
              Accepting signals from across the deep reaches. 
              Always listening for unique frequencies.
            </p>
          </div>

          <div className="space-y-8">
            <motion.div 
              whileHover={{ x: 10 }}
              className="flex items-center gap-6 group cursor-pointer"
            >
                <div className="p-4 bg-white/[0.03] border border-white/5 rounded-full group-hover:bg-accent-blue/20 transition-all duration-500 shadow-[0_0_20px_transparent] group-hover:shadow-accent-blue/20">
                  <MessageSquare size={20} className="text-accent-blue" />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Primary Frequency</p>
                  <p className="text-lg font-medium tracking-tight">deepikaper09@gmail.com</p>
                </div>
            </motion.div>
            
            <div className="flex gap-6 pt-8">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <motion.a 
                  key={i} 
                  href="#" 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="p-5 bg-white/[0.03] border border-white/5 rounded-full hover:bg-white hover:text-black transition-all shadow-xl"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <TiltCard>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 !rounded-sm space-y-10 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-br from-accent-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity blur-lg -z-10" />
            
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3 border-b border-white/10 pb-4 transition-colors focus-within:border-accent-blue">
                <label className="text-[10px] uppercase tracking-[0.3em] text-white/30 block">ID Identity</label>
                <input 
                  type="text" 
                  placeholder="DESIGNATION"
                  className="w-full bg-transparent text-base placeholder:text-white/5 outline-none font-light"
                />
              </div>
              <div className="space-y-3 border-b border-white/10 pb-4 transition-colors focus-within:border-accent-blue">
                <label className="text-[10px] uppercase tracking-[0.3em] text-white/30 block">Target Frequency</label>
                <input 
                  type="email" 
                  placeholder="ADDRESS"
                  className="w-full bg-transparent text-base placeholder:text-white/5 outline-none font-light"
                />
              </div>
              <div className="space-y-3 border-b border-white/10 pb-4 transition-colors focus-within:border-accent-blue">
                <label className="text-[10px] uppercase tracking-[0.3em] text-white/30 block">Transmission</label>
                <textarea 
                  rows={4}
                  placeholder="DEEP SPACE DATA"
                  className="w-full bg-transparent text-base placeholder:text-white/5 outline-none resize-none font-light"
                />
              </div>
              <button className="nav-link-style !opacity-100 px-10 py-5 bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all w-full md:w-auto cursor-pointer text-[12px] tracking-[0.4em]">
                [ Launch Signal ]
              </button>
            </form>
          </motion.div>
        </TiltCard>
      </div>

      <footer className="mt-40 mb-10 pt-12 border-t border-white/5 text-center text-white/10 text-[9px] uppercase tracking-[0.4em]">
        &copy; 2026 DEEPIKA. ALL SYSTEMS OPERATIONAL. 
      </footer>
    </section>
  );
}
