'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowDown, Github, Linkedin, Mail, Code } from 'lucide-react';
import CatPixel from './CatPixel';

const appleEase = [0.16, 1, 0.3, 1];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={ref} id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-[#1e1e2e]">
      {/* Cat pixels */}
      <CatPixel className="absolute top-32 right-32 z-0" delay={0.5} />
      <CatPixel className="absolute bottom-40 left-24 z-0" delay={0.7} />
      
      {/* Parallax background layers */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(108, 112, 134, 0.1) 2px, rgba(108, 112, 134, 0.1) 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(108, 112, 134, 0.1) 2px, rgba(108, 112, 134, 0.1) 4px)
          `,
          backgroundSize: '32px 32px',
          imageRendering: 'pixelated',
          y: useTransform(scrollYProgress, [0, 1], [0, 50])
        }}
      />
      
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-[#cba6f7]/10 via-[#89b4fa]/10 to-[#fab387]/10"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.5], [1, 0])
        }}
      />
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#6c7086_1px,transparent_1px),linear-gradient(to_bottom,#6c7086_1px,transparent_1px)] bg-[size:16px_16px] opacity-10" style={{ imageRendering: 'pixelated' }} />

      <motion.div 
        style={{ opacity, scale, y }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="flex flex-col md:flex-row-reverse items-center justify-center gap-12">
          {/* Profile Image - Parallax effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: appleEase, delay: 0.2 }}
            className="relative"
            style={{
              y: useTransform(scrollYProgress, [0, 0.5], [0, -30])
            }}
          >
            <motion.div
              className="relative w-56 h-56 md:w-80 md:h-80 overflow-hidden pixel-border border-4 border-[#cba6f7] pixel-shadow"
              style={{ 
                borderRadius: '0',
                imageRendering: 'pixelated'
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4, ease: appleEase }}
            >
              <Image
                src="/images/profile-portrait.jpg"
                alt="Viraj Chogle"
                fill
                className="object-cover scale-125"
                priority
                style={{ 
                  objectPosition: 'center 20%',
                  filter: 'contrast(1.1) saturate(0.9) brightness(0.95)',
                  imageRendering: 'pixelated'
                }}
              />
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `
                  repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(255, 255, 255, 0.05) 4px, rgba(255, 255, 255, 0.05) 8px),
                  repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255, 255, 255, 0.05) 4px, rgba(255, 255, 255, 0.05) 8px)
                `,
                backgroundSize: '8px 8px',
                imageRendering: 'pixelated',
                pointerEvents: 'none'
              }} />
            </motion.div>
            {/* Decorative squares with staggered animation */}
            {[
              { pos: '-top-2 -left-2', color: '#cba6f7', size: 'w-6 h-6', delay: 0.4 },
              { pos: '-bottom-2 -right-2', color: '#89b4fa', size: 'w-6 h-6', delay: 0.5 },
              { pos: '-top-2 -right-2', color: '#fab387', size: 'w-4 h-4', delay: 0.6 },
              { pos: '-bottom-2 -left-2', color: '#a6e3a1', size: 'w-4 h-4', delay: 0.7 },
            ].map((square, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: appleEase, delay: square.delay }}
                className={`absolute ${square.pos} ${square.size} pixel-border border-2`}
                style={{ 
                  borderRadius: '0',
                  backgroundColor: square.color,
                  borderColor: square.color
                }}
              />
            ))}
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: appleEase, delay: 0.3 }}
            className="text-center md:text-left flex-1"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: appleEase, delay: 0.4 }}
              className="text-lg md:text-xl text-[#bac2de] mb-4 font-medium"
            >
              Hello, I&apos;m
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: appleEase, delay: 0.5 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
                Viraj Chogle 
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: appleEase, delay: 0.6 }}
              className="text-xl md:text-2xl text-[#bac2de] mb-8 max-w-3xl font-medium"
            >
              Full-stack developer with 4+ years of experience building scalable financial and business applications. Currently pursuing MSCS at Stony Brook University.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: appleEase, delay: 0.7 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-12"
            >
              {[
                { icon: Github, href: 'https://github.com/virajchogle', color: '#f5c2e7' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/virajchogle', color: '#89b4fa' },
                { icon: Mail, href: 'mailto:viraj.chogle@stonybrook.edu', color: '#74c7ec' },
                { icon: Code, href: 'https://leetcode.com/u/virajchogle', color: '#f9e2af' },
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: appleEase, delay: 0.8 + idx * 0.1 }}
                  className="p-3 bg-[#313244] hover:bg-[#45475a] transition-colors pixel-border border-2 pixel-button"
                  style={{ 
                    borderRadius: '0',
                    borderColor: social.color
                  }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={24} style={{ color: social.color }} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: appleEase, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-[#cba6f7] to-[#89b4fa] font-semibold text-[#1e1e2e] pixel-border border-4 border-[#cba6f7] pixel-button pixel-shadow"
                style={{ borderRadius: '0' }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: appleEase }}
              >
                View My Work
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-[#313244] border-4 border-[#89b4fa] font-semibold text-[#89b4fa] pixel-button pixel-shadow hover:bg-[#45475a] transition-colors"
                style={{ borderRadius: '0' }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: appleEase }}
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8, ease: appleEase }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            className="text-[#cba6f7] hover:text-[#fab387] transition-colors"
            animate={{ y: [0, 10, 0] }}
            transition={{ 
              repeat: Infinity, 
              duration: 2,
              ease: 'easeInOut'
            }}
          >
            <ArrowDown size={32} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
