/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CosmicIntro from './components/CosmicIntro';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  return (
    <main className="relative min-h-screen">
      <AnimatePresence>
        {!isIntroComplete && (
          <CosmicIntro onComplete={() => setIsIntroComplete(true)} />
        )}
      </AnimatePresence>

      <div className={`transition-opacity duration-1000 ${isIntroComplete ? 'opacity-100' : 'opacity-0'}`}>
        {/* Background Layer */}
        <StarField />

        {/* Navigation Layer */}
        <Navbar />

        {/* Content Layer */}
        <motion.div 
          className="relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isIntroComplete ? 1 : 0 }}
          transition={{ duration: 2 }}
        >
          <Hero />
          <Introduction />
          <Education />
          <Projects />
          <Contact />
        </motion.div>

        {/* Custom noise and scanline overlay for texture */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[101] scanlines" />
      </div>
    </main>
  );
}
