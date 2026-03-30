'use client';

import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="text-xl font-bold tracking-tight">
            <span className="text-teal-400">Port</span>
            <span>folio</span>
          </a>

          {/* Social links */}
          <div className="flex items-center gap-3">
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background/70 hover:bg-teal-400 hover:text-foreground transition-colors"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-background/60 flex items-center gap-1">
            &copy; {currentYear} Angelo Jose Francisco. Made with
            <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
