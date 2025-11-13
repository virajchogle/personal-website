'use client';

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import CatPixel from './CatPixel';

const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Stony Brook University',
    location: 'Stony Brook, NY',
    period: 'Aug. 2025 – May 2027',
    status: 'Ongoing',
    coursework: [
      'Distributed Systems',
      'Database Systems',
      'Human-Computer Interaction',
      'User Interface Design',
    ],
  },
  {
    degree: 'Bachelor of Engineering in Information Technology',
    school: 'University of Mumbai',
    location: 'Mumbai, India',
    period: 'Aug. 2017 – May 2021',
    status: 'Completed',
    coursework: [],
  },
];

const appleEase = [0.16, 1, 0.3, 1];

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative bg-[#181825] overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-24 left-20 z-0" delay={0.2} />
      <CatPixel className="absolute bottom-32 right-24 z-0" delay={0.4} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-10 right-10 w-6 h-6 bg-[#89b4fa]/30 pixel-border border-2 border-[#89b4fa]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute bottom-10 left-10 w-8 h-8 bg-[#cba6f7]/30 pixel-border border-2 border-[#cba6f7]/50"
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
              Education
            </span>
          </h2>
          <p className="text-xl text-[#bac2de] max-w-2xl mx-auto">
            Academic journey and continuous learning
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: appleEase, delay: index * 0.2 }}
              className="bg-[#313244] border-4 border-[#6c7086] pixel-border pixel-shadow p-6 md:p-8 hover:border-[#cba6f7] transition-all"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                  className="p-3 bg-[#cba6f7]/20 pixel-border border-2 border-[#cba6f7]"
                  style={{ borderRadius: '0' }}
                >
                  <GraduationCap className="w-6 h-6 text-[#cba6f7]" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#cdd6f4] mb-1">{edu.degree}</h3>
                  <div className="flex items-center text-[#89b4fa] mb-2">
                    <Award size={16} className="mr-2" />
                    <span className="font-medium">{edu.school}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: appleEase, delay: index * 0.2 + 0.1 }}
                  className="flex items-center text-sm text-[#bac2de]"
                >
                  <MapPin size={14} className="mr-2" />
                  {edu.location}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, ease: appleEase, delay: index * 0.2 + 0.2 }}
                  className="flex items-center text-sm text-[#bac2de]"
                >
                  <Calendar size={14} className="mr-2" />
                  {edu.period}
                </motion.div>
                {edu.status && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: appleEase, delay: index * 0.2 + 0.3 }}
                    className="inline-block"
                  >
                    <span className={`px-3 py-1 text-xs font-medium pixel-border ${
                      edu.status === 'Ongoing'
                        ? 'bg-[#a6e3a1]/20 text-[#a6e3a1] border-2 border-[#a6e3a1]'
                        : 'bg-[#89b4fa]/20 text-[#89b4fa] border-2 border-[#89b4fa]'
                    }`}
                    style={{ borderRadius: '0' }}
                    >
                      {edu.status}
                    </span>
                  </motion.div>
                )}
              </div>

              {edu.coursework.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: appleEase, delay: index * 0.2 + 0.4 }}
                  className="pt-4 border-t-2 border-[#6c7086]"
                >
                  <p className="text-sm font-medium text-[#bac2de] mb-3">Relevant Coursework:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, ease: appleEase, delay: index * 0.2 + 0.4 + idx * 0.05 }}
                        className="px-3 py-1 bg-[#181825] border-2 border-[#6c7086] text-xs text-[#bac2de] pixel-border hover:border-[#cba6f7] transition-colors"
                        style={{ borderRadius: '0' }}
                      >
                        {course}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
