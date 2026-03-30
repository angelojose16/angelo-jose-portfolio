'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';
import { HeroWaves } from './waves';

const smoothEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: smoothEase },
  },
};

export function Hero() {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated wave backgrounds */}
      <HeroWaves />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center py-16 md:py-24"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Avatar */}
        <motion.div
          className="mb-6 flex justify-center"
          variants={itemVariants}
        >
          <div className="relative w-32 h-40 md:w-40 md:h-48 rounded-2xl overflow-hidden ring-4 ring-primary/20 ring-offset-4 ring-offset-background shadow-xl bg-muted">
            <Image
              src="/images/profile/avatar.jpg"
              alt="Angelo Jose Francisco"
              fill
              className="object-contain"
              sizes="160px"
              priority
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          className="text-primary font-medium text-sm md:text-base tracking-wider uppercase mb-3"
          variants={itemVariants}
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
          variants={itemVariants}
        >
          Angelo Jose{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-teal-400">
            Francisco
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          className="mt-4 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto"
          variants={itemVariants}
        >
          Full Stack Developer &amp; I.T. Specialist
        </motion.p>

        {/* Description */}
        <motion.p
          className="mt-4 text-sm md:text-base text-muted-foreground/80 max-w-lg mx-auto"
          variants={itemVariants}
        >
          I craft elegant digital experiences with modern web technologies.
          Passionate about clean code, beautiful design, and seamless user interactions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          variants={itemVariants}
        >
          <button
            onClick={scrollToAbout}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium text-sm shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            View My Work
            <ArrowDown className="h-4 w-4" />
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur text-foreground rounded-xl font-medium text-sm border border-border hover:bg-white hover:border-primary/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="mt-10 flex items-center justify-center gap-3"
          variants={itemVariants}
        >
          {[
            { icon: Github, label: 'GitHub', href: 'https://github.com/angelojose16' },
            { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/angelo-jose-enrico-francisco-0b047a3b2/' },
            { icon: Mail, label: 'Email', href: 'https://mail.google.com/mail/' },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={`Open ${label}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 backdrop-blur border border-border text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-white transition-all shadow-sm hover:shadow-md"
            >
              <Icon className="h-4.5 w-4.5" />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          title="Go to About Me"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          animate={{ y: [0, 6, 0], boxShadow: ['0 8px 20px rgba(15,118,110,0.25)', '0 12px 28px rgba(15,118,110,0.35)', '0 8px 20px rgba(15,118,110,0.25)'] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </motion.div>
    </section>
  );
}
