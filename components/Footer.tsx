'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, Code } from 'lucide-react';

import CatPixel from './CatPixel';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t-4 border-[#313244] bg-[#181825] relative overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-4 left-8 z-0" delay={0.1} />
      <CatPixel className="absolute top-4 right-8 z-0" delay={0.3} />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-[#bac2de] text-sm">
              © {new Date().getFullYear()} Viraj Chogle. All rights reserved.
            </p>
            <p className="text-[#6c7086] text-xs mt-1">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com/virajchogle"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-[#313244] border-2 border-[#6c7086] text-[#bac2de] hover:text-[#f5c2e7] hover:border-[#f5c2e7] transition-colors pixel-border pixel-button"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/virajchogle"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-[#313244] border-2 border-[#6c7086] text-[#bac2de] hover:text-[#89b4fa] hover:border-[#89b4fa] transition-colors pixel-border pixel-button"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="mailto:viraj.chogle@stonybrook.edu"
              className="p-2 bg-[#313244] border-2 border-[#6c7086] text-[#bac2de] hover:text-[#cba6f7] hover:border-[#cba6f7] transition-colors pixel-border pixel-button"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
            </motion.a>
            <motion.a
              href="https://leetcode.com/u/virajchogle"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-[#313244] border-2 border-[#6c7086] text-[#bac2de] hover:text-[#f9e2af] hover:border-[#f9e2af] transition-colors pixel-border pixel-button"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Code size={20} />
            </motion.a>
            <motion.button
              onClick={scrollToTop}
              className="p-2 bg-[#313244] border-2 border-[#6c7086] text-[#bac2de] hover:text-[#fab387] hover:border-[#fab387] transition-colors pixel-border pixel-button"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
