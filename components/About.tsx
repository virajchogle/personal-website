'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { Code, Database, Cloud, Smartphone, Users, MessageSquare, Target } from 'lucide-react';
import CatPixel from './CatPixel';

const skills = [
  { name: 'Full-Stack Development', icon: Code, description: 'React, Angular, Vue.js, Node.js, Express, .NET Core, ASP.NET' },
  { name: 'Distributed Systems', icon: Database, description: 'Paxos, Raft, PBFT, gRPC, Microservices, Kafka' },
  { name: 'Cloud & DevOps', icon: Cloud, description: 'AWS, Azure, Docker, Kubernetes, CI/CD, Jenkins' },
  { name: 'Database Systems', icon: Smartphone, description: 'Oracle, SQL Server, PostgreSQL, MongoDB, Redis' },
];

const technicalSkills = [
  {
    category: 'Tools & Technical',
    items: ['Microsoft Office (Word, Excel, PowerPoint)', 'Collaboration Tools (Zoom, Teams, Slack, Jira)'],
    icon: Code,
    color: 'mauve',
  },
  {
    category: 'Communication & Interpersonal',
    items: ['Team-work', 'Negotiation', 'Relationship Building', 'Cross-Cultural Collaboration'],
    icon: MessageSquare,
    color: 'blue',
  },
  {
    category: 'Leadership & Organization',
    items: ['Event Coordination', 'Team Leadership', 'Project Management', 'Strategic Planning'],
    icon: Target,
    color: 'peach',
  },
];

const appleEase = [0.16, 1, 0.3, 1];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  return (
    <section ref={ref} id="about" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative bg-[#181825] overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-28 right-28 z-0" delay={0.3} />
      <CatPixel className="absolute bottom-36 left-20 z-0" delay={0.5} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-10 right-10 w-8 h-8 bg-[#f5c2e7]/30 pixel-border border-2 border-[#f5c2e7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute bottom-10 left-10 w-6 h-6 bg-[#cba6f7]/30 pixel-border border-2 border-[#cba6f7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        style={{ opacity, y }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-xl text-[#bac2de] max-w-2xl mx-auto">
            Passionate software engineer with a love for creating elegant solutions to complex problems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
              className="text-lg text-[#bac2de] leading-relaxed"
            >
              I&apos;m a full-stack developer with 4 years of experience building financial and business applications that power large-scale enterprises. I specialize in distributed systems, system design, and full-stack modernization using JavaScript, TypeScript, C#, and SQL.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: appleEase, delay: 0.3 }}
              className="text-lg text-[#bac2de] leading-relaxed"
            >
              Currently pursuing my Master&apos;s in Computer Science at Stony Brook University, I&apos;m passionate about optimization, load balancing, and building fault-tolerant distributed systems. My goal is to build scalable, distributed, and optimized systems — aiming for high-impact roles at FAANG or similar companies.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: appleEase, delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {['TypeScript', 'JavaScript', 'C++', 'C#', 'Go', 'Python', 'React', 'Node.js', '.NET Core', 'AWS', 'Azure', 'Docker', 'PostgreSQL', 'MongoDB', 'gRPC', 'Paxos', 'Raft'].map((tech, idx) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, ease: appleEase, delay: 0.4 + idx * 0.03 }}
                  className="px-4 py-2 bg-[#313244] border-2 border-[#cba6f7] text-sm text-[#cba6f7] font-semibold pixel-border pixel-button"
                  style={{ borderRadius: '0' }}
                  whileHover={{ scale: 1.05, borderColor: '#89b4fa' }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: appleEase }}
              className="relative aspect-[4/3] overflow-hidden pixel-border border-4 border-[#cba6f7] pixel-shadow"
              style={{ borderRadius: '0' }}
            >
              <Image
                src="/images/profile_outdoor.jpg"
                alt="Viraj Chogle"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  filter: 'contrast(1.1) saturate(0.85) brightness(0.9)',
                  imageRendering: 'pixelated'
                }}
              />
              <div className="absolute inset-0 opacity-15" style={{
                backgroundImage: `
                  repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(255, 255, 255, 0.05) 4px, rgba(255, 255, 255, 0.05) 8px),
                  repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255, 255, 255, 0.05) 4px, rgba(255, 255, 255, 0.05) 8px)
                `,
                backgroundSize: '8px 8px',
                imageRendering: 'pixelated',
                pointerEvents: 'none'
              }} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: appleEase, delay: 0.5 }}
              className="absolute -top-3 -right-3 w-6 h-6 bg-[#89b4fa] pixel-border border-2 border-[#89b4fa]"
              style={{ borderRadius: '0' }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: appleEase, delay: 0.6 }}
              className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#cba6f7] pixel-border border-2 border-[#cba6f7]"
              style={{ borderRadius: '0' }}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: appleEase, delay: index * 0.1 }}
              className="p-6 bg-[#313244] border-4 border-[#6c7086] pixel-border pixel-shadow hover:border-[#cba6f7] transition-all group"
              style={{ borderRadius: '0' }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3, ease: appleEase }}
              >
                <skill.icon className="w-12 h-12 text-[#cba6f7] mb-4" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2 text-[#cdd6f4]">{skill.name}</h3>
              <p className="text-[#bac2de] text-sm">{skill.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Technical Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="mt-16"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="text-3xl font-bold mb-8 text-center"
          >
            <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
              Technical Skills
            </span>
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-6">
            {technicalSkills.map((skillGroup, index) => {
              const Icon = skillGroup.icon;
              const colorMap = {
                mauve: 'border-[#cba6f7] text-[#cba6f7]',
                blue: 'border-[#89b4fa] text-[#89b4fa]',
                peach: 'border-[#fab387] text-[#fab387]',
              };
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: appleEase, delay: index * 0.1 }}
                  className={`p-6 bg-[#313244] border-4 ${colorMap[skillGroup.color as keyof typeof colorMap]} pixel-border pixel-shadow`}
                  style={{ borderRadius: '0' }}
                  whileHover={{ scale: 1.03, y: -5 }}
                >
                  <Icon className={`w-10 h-10 ${colorMap[skillGroup.color as keyof typeof colorMap].split(' ')[1]} mb-4`} />
                  <h4 className="text-lg font-semibold mb-4 text-[#cdd6f4]">{skillGroup.category}</h4>
                  <ul className="space-y-2">
                    {skillGroup.items.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: appleEase, delay: index * 0.1 + idx * 0.05 }}
                        className="text-sm text-[#bac2de] flex items-start"
                      >
                        <span className={`${colorMap[skillGroup.color as keyof typeof colorMap].split(' ')[1]} mr-2`}>▸</span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
