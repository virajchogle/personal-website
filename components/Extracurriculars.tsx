'use client';

import { motion } from 'framer-motion';
import { Users, Trophy, Heart, Video, Footprints, Code2 } from 'lucide-react';
import CatPixel from './CatPixel';

const extracurriculars = [
  {
    title: 'Volunteer & Community Service',
    organization: 'U&I Organization & Khana Chahiye Foundation',
    description: 'Mentored underprivileged children at U&I Organization and volunteered at Khana Chahiye Foundation, organizing educational and community initiatives.',
    icon: Heart,
    color: 'mauve',
  },
  {
    title: 'Hospitality & Cultural Activities',
    organization: 'Zostel & The Hosteller',
    description: 'Managed hostel operations and organized events at Zostel and The Hosteller, collaborating with international guests and fostering cross-cultural relationships.',
    icon: Users,
    color: 'blue',
  },
  {
    title: 'Content Creator',
    organization: 'Humpster (YouTube)',
    description: 'Runs a YouTube channel creating football-themed chat-style stories inspired by Beluga. Combines passion for football with creative storytelling and content creation.',
    icon: Video,
    color: 'peach',
  },
];

const colorClasses = {
  mauve: 'bg-[#cba6f7]/20 border-[#cba6f7] text-[#cba6f7] hover:border-[#cba6f7]/80',
  blue: 'bg-[#89b4fa]/20 border-[#89b4fa] text-[#89b4fa] hover:border-[#89b4fa]/80',
  peach: 'bg-[#fab387]/20 border-[#fab387] text-[#fab387] hover:border-[#fab387]/80',
  pink: 'bg-[#f5c2e7]/20 border-[#f5c2e7] text-[#f5c2e7] hover:border-[#f5c2e7]/80',
  green: 'bg-[#a6e3a1]/20 border-[#a6e3a1] text-[#a6e3a1] hover:border-[#a6e3a1]/80',
};

const appleEase = [0.16, 1, 0.3, 1];

export default function Extracurriculars() {
  return (
    <section id="extracurriculars" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative bg-[#181825] overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-16 left-16 z-0" delay={0.3} />
      <CatPixel className="absolute bottom-20 right-20 z-0" delay={0.5} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-10 left-10 w-8 h-8 bg-[#f5c2e7]/30 pixel-border border-2 border-[#f5c2e7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute top-20 right-20 w-6 h-6 bg-[#cba6f7]/30 pixel-border border-2 border-[#cba6f7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.4 }}
        className="absolute bottom-20 left-20 w-6 h-6 bg-[#89b4fa]/30 pixel-border border-2 border-[#89b4fa]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.6 }}
        className="absolute bottom-10 right-10 w-8 h-8 bg-[#fab387]/30 pixel-border border-2 border-[#fab387]/50"
        style={{ borderRadius: '0' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
              Extracurriculars & Volunteer Experience
            </span>
          </h2>
          <p className="text-xl text-[#bac2de] max-w-2xl mx-auto">
            Beyond code: Leadership, community, and personal passions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {extracurriculars.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: appleEase, delay: index * 0.15 }}
                className={`bg-[#313244] border-4 ${colorClasses[activity.color as keyof typeof colorClasses]} pixel-border pixel-shadow p-6 hover:scale-105 transition-all group relative`}
                style={{ borderRadius: '0' }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="flex items-start gap-4 mb-4"
                >
                  <div className={`p-3 ${colorClasses[activity.color as keyof typeof colorClasses].split(' ')[0]} pixel-border border-2`} style={{ borderRadius: '0' }}>
                    <Icon className={`w-6 h-6 ${colorClasses[activity.color as keyof typeof colorClasses].split(' ')[2]}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1 text-[#cdd6f4]">{activity.title}</h3>
                    <p className="text-sm font-medium text-[#bac2de] opacity-80">{activity.organization}</p>
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: appleEase, delay: index * 0.15 + 0.2 }}
                  className="text-[#bac2de] leading-relaxed text-sm"
                >
                  {activity.description}
                </motion.p>
                
                {/* Pixel art corner decoration */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 0.3, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: appleEase, delay: index * 0.15 + 0.3 }}
                  className={`absolute top-2 right-2 w-3 h-3 ${colorClasses[activity.color as keyof typeof colorClasses].split(' ')[0]}`}
                  style={{ borderRadius: '0' }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
