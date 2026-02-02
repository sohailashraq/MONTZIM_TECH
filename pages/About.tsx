import React from 'react';
import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: "easeInOut" as const }
};

const About = () => (
  <motion.div className="min-h-screen pt-24 pb-20 container mx-auto px-4" {...pageTransition}>
    <div className="max-w-4xl mx-auto">
        <AboutSection />
    </div>
  </motion.div>
);

export default About;