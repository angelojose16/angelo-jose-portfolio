'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionHeader } from './section-header';
import { skills } from '@/lib/portfolio-data';
import { Card, CardContent } from '@/components/ui/card';
import { Code2, Server, Wrench, Palette } from 'lucide-react';

const categoryConfig = {
  frontend: { label: 'Frontend', icon: Code2, color: 'text-teal-600', bg: 'bg-teal-50' },
  backend: { label: 'Backend', icon: Server, color: 'text-amber-600', bg: 'bg-amber-50' },
  tools: { label: 'Tools', icon: Wrench, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  design: { label: 'Design', icon: Palette, color: 'text-orange-500', bg: 'bg-orange-50' },
};

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' });

  const categories = Object.entries(categoryConfig);

  return (
    <section id="skills" className="py-20 md:py-28 wavy-bg-gradient" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Skills"
          subtitle="Technologies and tools I work with on a daily basis"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map(([key, config], catIdx) => {
            const categorySkills = skills.filter((s) => s.category === key);
            const Icon = config.icon;

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={
                  isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.98 }
                }
                transition={{
                  duration: 0.6,
                  delay: catIdx * 0.12,
                  ease: 'easeOut',
                }}
              >
                <Card className="h-full border-border/50 hover:border-primary/30 transition-all hover:shadow-lg">
                  <CardContent className="p-5 md:p-6">
                    {/* Category header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${config.bg} ${config.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {config.label}
                      </h3>
                    </div>

                    {/* Skills list */}
                    <div className="space-y-4">
                      {categorySkills.map((skill, skillIdx) => (
                        <div key={skill.id}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-foreground">
                              {skill.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-teal-400"
                              initial={{ width: 0 }}
                              animate={
                                isInView ? { width: `${skill.level}%` } : { width: 0 }
                              }
                              transition={{
                                duration: 1,
                                delay: catIdx * 0.12 + skillIdx * 0.08 + 0.3,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Other Skills card */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 25, scale: 0.99 }}
          animate={
            isInView
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 25, scale: 0.99 }
          }
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        >
          <Card className="border-border/50 hover:border-primary/30 transition-all hover:shadow-lg">
            <CardContent className="p-5 md:p-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Palette className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Other Important Skills</h3>
                </div>

                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                  <li>Adaptive to other frameworks and tools depending on the given scenario.</li>
                  <li>Tests the changes first either on mobile or desktop, depending on the project to check for errors.</li>
                  <li>Communication both through online or face-to-face.</li>
                  <li>Connects easily to members through teamwork and unity.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
