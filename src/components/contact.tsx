'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { SectionHeader } from './section-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

type ContactFormFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState<ContactFormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormFields, string>>>({});
  const [formError, setFormError] = useState('');

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'angelojoseenrico@gmail.com', href: 'mailto:angelojoseenrico@gmail.com' },
    { icon: Phone, label: 'Phone', value: '09156670354', href: 'tel:09156670354' },
    { icon: MapPin, label: 'Location', value: 'Caloocan City, Metro Manila', href: '#' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const nextErrors: Partial<Record<keyof ContactFormFields, string>> = {};

    if (!trimmed.name) nextErrors.name = 'Name is required.';
    if (!trimmed.email) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!trimmed.subject) nextErrors.subject = 'Subject is required.';
    if (!trimmed.message) nextErrors.message = 'Message is required.';

    const isAllEmpty = Object.values(trimmed).every((value) => value.length === 0);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormError(
        isAllEmpty
          ? 'Please fill in all fields before sending your message.'
          : 'Please complete the missing required fields before sending.'
      );
      return;
    }

    setErrors({});
    setFormError('');

    const recipient = 'angelojoseenrico@gmail.com';
    const emailBody = [
      `Name: ${trimmed.name}`,
      `Email: ${trimmed.email}`,
      '',
      trimmed.message,
    ].join('\n');

    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(trimmed.subject)}&body=${encodeURIComponent(emailBody)}`;
    const openedWindow = window.open(composeUrl, '_blank', 'noopener,noreferrer');

    if (openedWindow) {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setFormError('');
    }
  };

  const handleInputChange = (field: keyof ContactFormFields, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (formError) {
      setFormError('');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 wavy-bg-gradient" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Contact"
          subtitle="Let's work together! Feel free to reach out for collaborations or just a friendly chat."
        />

        <div className="grid md:grid-cols-5 gap-8 md:gap-10">
          {/* Contact info */}
          <motion.div
            className="md:col-span-2 space-y-5"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h3 className="text-xl font-semibold text-foreground">Get in Touch</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to
              be part of your vision. Drop me a message and I&apos;ll get back to you as soon as
              possible.
            </p>

            <div className="space-y-3 pt-2">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/60 transition-colors group"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            className="md:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          >
            <Card className="border-border/50">
              <CardContent className="p-5 md:p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {formError && (
                    <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {formError}
                    </p>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Name
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className="border-border/60 focus:border-primary"
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Email
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        aria-invalid={Boolean(errors.email)}
                        className="border-border/60 focus:border-primary"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Subject
                    </label>
                    <Input
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="What's this about?"
                      aria-invalid={Boolean(errors.subject)}
                      className="border-border/60 focus:border-primary"
                    />
                    {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Message
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell me about your project..."
                      rows={5}
                      aria-invalid={Boolean(errors.message)}
                      className="border-border/60 focus:border-primary resize-none"
                    />
                    {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
