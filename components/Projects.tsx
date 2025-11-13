'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import CatPixel from './CatPixel';

const appleEase = [0.16, 1, 0.3, 1];

const projects = [
  {
    title: 'Paxos-Based Distributed Banking System',
    description: 'Production-grade distributed banking system implementing Paxos consensus from scratch using Go and gRPC. Guarantees ACID properties across multiple nodes with 4-phase protocol, automated leader elections, and 50%+ node failure tolerance. Optimized gRPC communication achieving 40% network overhead reduction and sub-second latency.',
    technologies: ['Go', 'gRPC', 'Protocol Buffers', 'Paxos', 'Multi-threading', 'Distributed Systems'],
    image: '🏦',
    github: 'https://github.com/virajchogle',
    live: '',
    featured: true,
  },
  {
    title: 'PBFT Consensus Protocol',
    description: 'Implemented Practical Byzantine Fault Tolerance (PBFT) from scratch in C++. Features include checkpointing, view change, optimistic phase reduction, and transaction throughput benchmarking. Focused on system reliability and high-performance message passing.',
    technologies: ['C++', 'PBFT', 'Distributed Systems', 'Consensus Algorithms'],
    image: '🔐',
    github: 'https://github.com/virajchogle',
    live: '',
    featured: true,
  },
  {
    title: 'Financio - E-Commerce Platform',
    description: 'Full-stack e-commerce platform with microservices design using React frontend and Node.js/Express REST APIs. Implemented MongoDB for product catalog with Redis caching layer, deployed on AWS with Docker. Reduced query latency by 65% and supports 1000+ concurrent users.',
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'JWT'],
    image: '🛒',
    github: 'https://github.com/virajchogle',
    live: '',
    featured: true,
  },
  {
    title: 'GL Approver Matrix',
    description: 'Designed dynamic UI using Knockout.js and jQuery DataTables for financial approval workflows. Enabled inline editing, dropdowns, and team-based access control, improving financial approval processes at Ingram Micro.',
    technologies: ['Knockout.js', 'jQuery', 'DataTables', 'JavaScript', 'SQL Server'],
    image: '📊',
    github: '',
    live: '',
    featured: false,
  },
  {
    title: 'Object Pool Implementation',
    description: 'Built a generic, dynamic capacity-doubling object pool supporting any user-defined type in C++. Optimized for memory reuse and high-throughput allocation scenarios, reducing memory fragmentation.',
    technologies: ['C++', 'Memory Management', 'Data Structures', 'Performance Optimization'],
    image: '⚡',
    github: 'https://github.com/virajchogle',
    live: '',
    featured: false,
  },
  {
    title: 'Foreign Exchange Calculator & Ledger Tracking',
    description: 'Full-stack financial tools enabling multi-currency calculations, journal entry automation, and reconciliation. Built using SQL and Oracle PL/SQL, processing $900K+ annual transactions with high accuracy.',
    technologies: ['C#', 'ASP.NET', 'Oracle', 'PL/SQL', 'SQL Server', 'Vue.js'],
    image: '💱',
    github: '',
    live: '',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative bg-[#181825] overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-24 left-24 z-0" delay={0.2} />
      <CatPixel className="absolute bottom-28 right-28 z-0" delay={0.4} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-20 left-20 w-6 h-6 bg-[#89b4fa]/30 pixel-border border-2 border-[#89b4fa]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute bottom-20 right-20 w-8 h-8 bg-[#cba6f7]/30 pixel-border border-2 border-[#cba6f7]/50"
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
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-[#bac2de] max-w-2xl mx-auto">
            A collection of projects I&apos;ve built and contributed to
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: appleEase }}
                className={`group relative bg-[#313244] border-4 border-[#6c7086] pixel-border pixel-shadow overflow-hidden hover:border-[#cba6f7] transition-all ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                style={{ borderRadius: '0' }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
              <div className="p-6 h-full flex flex-col">
                <div className="text-5xl mb-4">{project.image}</div>
                
                <h3 className="text-xl font-semibold text-[#cdd6f4] mb-2 group-hover:text-[#cba6f7] transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-[#bac2de] mb-4 flex-grow leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, ease: appleEase, delay: index * 0.1 + techIndex * 0.05 }}
                      className="px-3 py-1 bg-[#181825] border-2 border-[#6c7086] text-xs text-[#bac2de] pixel-border hover:border-[#cba6f7] transition-colors"
                      style={{ borderRadius: '0' }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t-2 border-[#6c7086]">
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#bac2de] hover:text-[#f5c2e7] transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <Github size={18} />
                      <span className="text-sm">Code</span>
                    </motion.a>
                  )}
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[#bac2de] hover:text-[#cba6f7] transition-colors ml-auto"
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-sm">Live Demo</span>
                      <ExternalLink size={18} />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#cba6f7]/0 to-[#89b4fa]/0 group-hover:from-[#cba6f7]/10 group-hover:to-[#89b4fa]/10 transition-all pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

