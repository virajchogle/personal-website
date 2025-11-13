'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Mail, Linkedin, Github, FileText, Phone, Code } from 'lucide-react';
import CatPixel from './CatPixel';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  resumeLink: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
});

type ContactFormData = z.infer<typeof contactSchema>;

const appleEase = [0.16, 1, 0.3, 1];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log('Form submitted:', data);
      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#181825] relative overflow-hidden">
      {/* Cat pixels */}
      <CatPixel className="absolute top-16 right-24 z-0" delay={0.2} />
      <CatPixel className="absolute bottom-24 left-20 z-0" delay={0.4} />
      
      {/* Pixel art decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase }}
        className="absolute top-10 left-10 w-8 h-8 bg-[#f5c2e7]/30 pixel-border border-2 border-[#f5c2e7]/50"
        style={{ borderRadius: '0' }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: appleEase, delay: 0.2 }}
        className="absolute bottom-10 right-10 w-6 h-6 bg-[#cba6f7]/30 pixel-border border-2 border-[#cba6f7]/50"
        style={{ borderRadius: '0' }}
      />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#cba6f7] via-[#89b4fa] to-[#fab387] bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="text-lg text-[#bac2de] max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Let&apos;s talk!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info - Compact */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-[#cdd6f4] mb-3">Let&apos;s Connect</h3>
            <p className="text-sm text-[#bac2de] leading-relaxed mb-4">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities.
            </p>

            <div className="space-y-3">
              {[
                { icon: Mail, href: 'mailto:viraj.chogle@stonybrook.edu', text: 'viraj.chogle@stonybrook.edu', color: '#cba6f7' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/virajchogle', text: 'LinkedIn', color: '#89b4fa' },
                { icon: Github, href: 'https://github.com/virajchogle', text: 'GitHub', color: '#f5c2e7' },
                { icon: Code, href: 'https://leetcode.com/u/virajchogle', text: 'LeetCode', color: '#f9e2af' },
                { icon: Phone, href: 'tel:+16319747732', text: '+1 (631) 974-7732', color: '#fab387' },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={idx}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: appleEase, delay: idx * 0.1 }}
                    className="flex items-center gap-2 text-sm text-[#bac2de] hover:text-[#cba6f7] transition-colors group"
                    whileHover={{ x: 5 }}
                  >
                    <div 
                      className="p-1.5 bg-[#313244] border-2 border-[#6c7086] pixel-border group-hover:border-[#cba6f7] transition-colors pixel-button"
                      style={{ borderRadius: '0', borderColor: item.color }}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                    </div>
                    <span className="text-xs">{item.text}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form - Compact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: appleEase }}
            className="bg-[#313244] border-4 border-[#6c7086] pixel-border pixel-shadow p-5"
            style={{ borderRadius: '0' }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-[#cdd6f4] mb-1.5">
                  Name
                </label>
                <input
                  {...register('name')}
                  type="text"
                  id="name"
                  className="w-full px-3 py-2 text-sm bg-[#181825] border-2 border-[#6c7086] text-[#cdd6f4] placeholder-[#6c7086] focus:outline-none focus:border-[#cba6f7] transition-colors pixel-border"
                  style={{ borderRadius: '0' }}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#f38ba8]">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#cdd6f4] mb-1.5">
                  Email
                </label>
                <input
                  {...register('email')}
                  type="email"
                  id="email"
                  className="w-full px-3 py-2 text-sm bg-[#181825] border-2 border-[#6c7086] text-[#cdd6f4] placeholder-[#6c7086] focus:outline-none focus:border-[#cba6f7] transition-colors pixel-border"
                  style={{ borderRadius: '0' }}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#f38ba8]">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="resumeLink" className="block text-xs font-medium text-[#cdd6f4] mb-1.5">
                  Resume Link <span className="text-[#6c7086]">(Optional)</span>
                </label>
                <div className="relative">
                  <FileText size={14} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-[#6c7086]" />
                  <input
                    {...register('resumeLink')}
                    type="url"
                    id="resumeLink"
                    className="w-full pl-8 pr-3 py-2 text-sm bg-[#181825] border-2 border-[#6c7086] text-[#cdd6f4] placeholder-[#6c7086] focus:outline-none focus:border-[#cba6f7] transition-colors pixel-border"
                    style={{ borderRadius: '0' }}
                    placeholder="https://..."
                  />
                </div>
                {errors.resumeLink && (
                  <p className="mt-1 text-xs text-[#f38ba8]">{errors.resumeLink.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-[#cdd6f4] mb-1.5">
                  Message
                </label>
                <textarea
                  {...register('message')}
                  id="message"
                  rows={4}
                  className="w-full px-3 py-2 text-sm bg-[#181825] border-2 border-[#6c7086] text-[#cdd6f4] placeholder-[#6c7086] focus:outline-none focus:border-[#cba6f7] transition-colors resize-none pixel-border"
                  style={{ borderRadius: '0' }}
                  placeholder="Tell me about your project!"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#f38ba8]">{errors.message.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-2.5 bg-gradient-to-r from-[#cba6f7] to-[#89b4fa] font-semibold text-sm text-[#1e1e2e] pixel-border border-4 border-[#cba6f7] pixel-button pixel-shadow hover:shadow-lg hover:shadow-[#cba6f7]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{ borderRadius: '0' }}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#1e1e2e] border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-[#a6e3a1]/10 border-2 border-[#a6e3a1] pixel-border text-[#a6e3a1] text-xs text-center"
                  style={{ borderRadius: '0' }}
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-[#f38ba8]/10 border-2 border-[#f38ba8] pixel-border text-[#f38ba8] text-xs text-center"
                  style={{ borderRadius: '0' }}
                >
                  Something went wrong. Please try again later.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
