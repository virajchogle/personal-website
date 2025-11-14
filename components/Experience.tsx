'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin, Code2, Users } from 'lucide-react';
import CatPixel from './CatPixel';

const softwareExperiences = [
  {
    title: 'Software Developer',
    company: 'Ingram Micro',
    location: 'Mumbai, India',
    period: 'June 2022 - May 2025',
    bullets: [
      'Engineered enterprise financial platform using C#, ASP.NET Core Web API, Vue.js, and SQL Server processing $900K+ annual transactions with 99.9% availability',
      'Served 500+ users through event-driven architecture and message queuing',
      'Led migration from monolithic to microservices architecture, reducing deployment cycles by 60%',
      'Enhanced database performance through execution plan analysis and columnstore indexing, reducing report generation from 8 minutes to 2 minutes (75% improvement)',
      'Coordinated cultural and corporate events by working closely with Team JOSH (Cultural Committee)',
      'Spearheaded event planning and execution for Team EMEA, leading to multiple award-winning performances',
    ],
    technologies: ['C#', 'ASP.NET Core', 'Vue.js', 'Angular', 'SQL Server', 'Azure', 'Docker', 'CI/CD', 'Knockout.js'],
  },
  {
    title: 'Software Engineer',
    company: 'LTIMindtree',
    location: 'Mumbai, India',
    period: 'June 2021 - May 2022',
    bullets: [
      'Developed full-stack web application using Angular SPA, TypeScript, .NET Core backend services, and MongoDB with Stripe API integration',
      'Supported 5K+ daily active users with 99.5% uptime',
      'Improved SQL Server performance through stored procedure optimization and query tuning, enhancing reporting speed by 30%',
      'Implemented real-time communication system using SignalR WebSocket protocol, reducing MTTR by 35%',
      'Collaborated with cross-functional and global teams across the US, Europe, and Asia',
      'Mentored and onboarded new hires, providing technical guidance and knowledge transfer',
    ],
    technologies: ['Angular', 'TypeScript', '.NET Core', 'MongoDB', 'SQL Server', 'SignalR', 'Stripe API', 'Azure'],
  },
];

const otherExperiences = [
  {
    title: 'Intramural Official',
    company: 'Campus Recreation and Wellness, Stony Brook University',
    location: 'New York, USA',
    period: 'October 2025 – Present',
    bullets: [
      'Officiate intramural sports events, ensuring fair play and enforcing rules',
      'Maintain smooth game operations and accurate records',
      'Collaborate with staff and volunteers to organize schedules and manage equipment',
    ],
    technologies: ['Event Management', 'Team Coordination', 'Rule Enforcement'],
  },
  {
    title: 'Student Representative',
    company: 'VIT, Mumbai University',
    location: 'Mumbai, India',
    period: 'June 2017 – May 2021',
    bullets: [
      'Represented 120+ students as Class Representative',
      'Coordinated with faculty to resolve academic and administrative concerns',
      'Organized class schedules, learning sessions, and exam prep groups',
    ],
    technologies: ['Leadership', 'Communication', 'Event Organization', 'Academic Coordination'],
  },
  {
    title: 'Content Contributor',
    company: 'Food Blogging Channel - Instagram',
    location: 'Mumbai, India',
    period: 'Dec. 2018 – March 2020',
    bullets: [
      'Supported content planning and audience engagement',
      'Contributed to campaigns with 50M+ views',
      'Assisted in social media promotion and branding',
    ],
    technologies: ['Content Creation', 'Social Media Marketing', 'Digital Analytics', 'Branding'],
  },
  {
    title: 'Head of Sponsorship and Marketing',
    company: 'VERVE, VIT',
    location: 'Mumbai, India',
    period: 'June 2019 – March 2020',
    bullets: [
      'Led a team of 25 to secure sponsorships worth $10000+ from corporate and local businesses',
      'Increased event visibility and footfall by 40%',
      'Negotiated contracts, managed vendor relationships, and executed marketing campaigns',
    ],
    technologies: ['Team Leadership', 'Sponsorship', 'Negotiation', 'Marketing', 'Event Management'],
  },
];

const appleEase = [0.16, 1, 0.3, 1];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <section ref={ref} id="experience" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#1e1e2e] relative overflow-hidden" itemScope itemType="https://schema.org/Person">
      {/* Cat pixels */}
      <CatPixel className="absolute top-20 right-20 z-0" delay={0.3} />
      <CatPixel className="absolute bottom-32 left-16 z-0" delay={0.5} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-10 left-10 w-6 h-6 bg-[#f5c2e7]/30 pixel-border border-2 border-[#f5c2e7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute bottom-10 right-10 w-8 h-8 bg-[#89b4fa]/30 pixel-border border-2 border-[#89b4fa]/50"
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
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-xl text-[#bac2de] max-w-2xl mx-auto">
            My professional journey and the roles that shaped my expertise
          </p>
        </motion.div>

        {/* Software Engineering Experience - Timeline Layout */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <Code2 className="w-8 h-8 text-[#cba6f7]" />
              <h3 className="text-3xl font-bold text-[#cdd6f4]">Software Engineering</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-[#cba6f7] to-transparent"></div>
            </div>
            <p className="text-[#bac2de] text-lg">4+ years building scalable systems and enterprise applications</p>
          </motion.div>

          {/* Vertical Stacked Layout */}
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {softwareExperiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    ease: appleEase
                  }}
                  className="relative"
                >
                  <article itemScope itemType="https://schema.org/OrganizationRole">
                    <motion.div
                      className="p-8 bg-gradient-to-br from-[#313244] to-[#181825] border-4 border-[#cba6f7] pixel-border pixel-shadow hover:border-[#89b4fa] transition-all relative overflow-hidden group"
                      style={{ borderRadius: '0' }}
                      whileHover={{ scale: 1.01, y: -2 }}
                    >
                      {/* Animated background gradient on hover */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-[#cba6f7]/5 to-[#89b4fa]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-2 h-2 bg-[#cba6f7] pixel-border border border-[#cba6f7]" style={{ borderRadius: '0' }} />
                          <h3 className="text-2xl font-bold text-[#cdd6f4]" itemProp="roleName">{exp.title}</h3>
                        </div>
                        <div className="flex items-center text-[#89b4fa] mb-3 ml-5" itemScope itemType="https://schema.org/Organization">
                          <Briefcase size={18} className="mr-2" />
                          <span className="font-semibold text-lg" itemProp="name">{exp.company}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-[#bac2de] mb-6 ml-5">
                          <div className="flex items-center">
                            <Calendar size={16} className="mr-2" />
                            <time className="font-medium" itemProp="startDate" dateTime={exp.period.split(' - ')[0]}>
                              {exp.period}
                            </time>
                          </div>
                          <div className="flex items-center" itemScope itemType="https://schema.org/PostalAddress">
                            <MapPin size={16} className="mr-2" />
                            <span className="font-medium" itemProp="addressLocality">{exp.location}</span>
                          </div>
                        </div>

                        <ul className="space-y-3 mb-6 ml-5">
                          {exp.bullets.map((bullet, bulletIndex) => (
                            <motion.li
                              key={bulletIndex}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, ease: appleEase, delay: index * 0.2 + bulletIndex * 0.1 }}
                              className="text-[#bac2de] leading-relaxed flex items-start"
                            >
                              <span className="text-[#cba6f7] mr-3 mt-1">▸</span>
                              <span>{bullet}</span>
                            </motion.li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-3 ml-5">
                          {exp.technologies.map((tech, techIndex) => (
                            <motion.span
                              key={tech}
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.2 + techIndex * 0.05 }}
                              className="px-4 py-2 bg-[#181825] border-2 border-[#cba6f7] text-sm text-[#cba6f7] font-medium pixel-border hover:bg-[#cba6f7]/10 transition-colors"
                              style={{ borderRadius: '0' }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </article>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Experience - Compact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <Users className="w-6 h-6 text-[#6c7086]" />
            <h3 className="text-2xl font-semibold text-[#bac2de]">Other Experience</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-[#6c7086] to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {otherExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: appleEase
                }}
              >
                <motion.div
                  className="p-6 bg-[#313244] border-4 border-[#6c7086] pixel-border pixel-shadow hover:border-[#6c7086]/80 transition-all h-full"
                  style={{ borderRadius: '0' }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-[#cdd6f4] mb-1">{exp.title}</h3>
                    <div className="flex items-center text-[#89b4fa] mb-2">
                      <Briefcase size={14} className="mr-2" />
                      <span className="font-medium text-sm">{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#bac2de] mb-3">
                    <div className="flex items-center">
                      <Calendar size={12} className="mr-1" />
                      {exp.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={12} className="mr-1" />
                      {exp.location}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.bullets.map((bullet, bulletIndex) => (
                      <motion.li
                        key={bulletIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, ease: appleEase, delay: index * 0.1 + bulletIndex * 0.05 }}
                        className="text-[#bac2de] leading-relaxed text-sm flex items-start"
                      >
                        <span className="text-[#6c7086] mr-2 mt-1">▸</span>
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-[#181825] border border-[#6c7086] text-xs text-[#bac2de] pixel-border"
                        style={{ borderRadius: '0' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
