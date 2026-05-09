import { motion } from 'motion/react';
import { Rocket, User, Layout, Star, Clock, Mail } from 'lucide-react';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'Intro', id: 'about' },
  { name: 'Education', id: 'education' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 md:px-16 py-8"
    >
      <div className="font-serif italic text-2xl tracking-wider select-none">D.</div>
      
      <ul className="flex items-center gap-6 md:gap-10">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollTo(item.id)}
              className="nav-link-style cursor-pointer outline-none"
            >
              {item.name}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
