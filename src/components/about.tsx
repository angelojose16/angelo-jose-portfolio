'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { SectionHeader } from './section-header';
import { education, works, experiences } from '@/lib/portfolio-data';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' });
  const startYear = 2024;
  const yearsExp = Math.max(1, new Date().getFullYear() - startYear);
  const projectCount = works.length;
  const clientCount = experiences.length;

  return (
    <section id="about" className="py-20 md:py-28 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="About Me"
          subtitle="A brief introduction to who I am and my educational background"
        />

        {/* Bio section */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center mb-16 md:mb-20">
          {/* Image */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: -40, scale: 0.98 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: -40, scale: 0.98 }
            }
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="relative w-64 h-80 md:w-72 md:h-[360px] rounded-2xl overflow-hidden shadow-xl bg-muted">
              <Image
                src="/images/profile/avatar.jpg"
                alt="Angelo Jose Francisco"
                fill
                className="object-contain"
                sizes="288px"
                loading="eager"
              />
              {/* Decorative border */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />

              {/* Decorative elements */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-xl bg-teal-100 shadow-lg -z-10" />
              <div className="absolute -top-3 -left-3 w-16 h-16 rounded-lg bg-teal-200 shadow-lg -z-10" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.99 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: 40, scale: 0.99 }
            }
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              A passionate developer who loves creating beautiful things
            </h3>
            <div className="space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed">
              <p>
                I&apos;m a full-stack developer with over 2 years of experience building web and
                mobile applications. I specialize in React, Next.js, TypeScript, and several
                other tools with a strong focus on creating intuitive and performant products
                for society. I always adapt to things depending on the situation.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m also more into research, mainly the latest
                trends in the I.T. industry, as well as reading books related to my career.
              </p>
            </div>

            {/* Quick stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[
                { value: `${yearsExp}+`, label: 'Years Exp.' },
                { value: `${projectCount}+`, label: 'Projects' },
                { value: `${clientCount}+`, label: 'Clients' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-3 rounded-xl bg-muted/50"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, delay: 0.2 + idx * 0.08, ease: 'easeOut' }}
                >
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Education Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">Education</h3>
          <Tabs defaultValue="college" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="elementary" className="text-xs sm:text-sm">
                Elementary
              </TabsTrigger>
              <TabsTrigger value="highschool" className="text-xs sm:text-sm">
                High School
              </TabsTrigger>
              <TabsTrigger value="college" className="text-xs sm:text-sm">
                College
              </TabsTrigger>
            </TabsList>

            {Object.entries(education).map(([key, items]) => (
              <TabsContent key={key} value={key}>
                <div className="space-y-4">
                  {items.map((edu, idx) => (
                    <motion.div
                      key={edu.institution + idx}
                      initial={{ opacity: 0, y: 15 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                    >
                      <Card className="overflow-hidden border-border/50 hover:border-primary/30 transition-colors">
                        <CardContent className="p-5 md:p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                              {key === 'elementary' ? (
                                <BookOpen className="h-5 w-5" />
                              ) : key === 'highschool' ? (
                                <Award className="h-5 w-5" />
                              ) : (
                                <GraduationCap className="h-5 w-5" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                                <h4 className="font-semibold text-foreground text-base">
                                  {edu.institution}
                                </h4>
                                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full whitespace-nowrap">
                                  {edu.period}
                                </span>
                              </div>
                              {edu.degree && edu.field && (
                                <p className="text-sm text-primary font-medium">
                                  {edu.degree} — {edu.field}
                                </p>
                              )}
                              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                {edu.description}
                              </p>
                              {edu.achievements && edu.achievements.length > 0 && (
                                <ul className="mt-3 space-y-1.5">
                                  {edu.achievements.map((achievement, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                      {achievement}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
