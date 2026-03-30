'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award } from 'lucide-react';
import Image from 'next/image';
import { SectionHeader } from './section-header';
import { credentials } from '@/lib/portfolio-data';
import { ImageModal } from './image-modal';
import { ModalItem } from '@/lib/types';

export function Credentials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' });
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [modalItem, setModalItem] = useState<ModalItem | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
  };

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 340;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
    setTimeout(checkScroll, 400);
  };

  const openModal = (item: (typeof credentials)[number]) => {
    setModalItem({
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image,
      subtitle: `Issued by ${item.issuer}`,
      date: item.date,
    });
  };

  return (
    <section id="credentials" className="py-20 md:py-28 wavy-bg-gradient" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Credentials"
          subtitle="Certifications and achievements that validate my expertise"
        />

        {/* Carousel container */}
        <div className="relative">
          {/* Left nav button */}
          <AnimatePresence>
            {canScrollLeft && (
              <motion.button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-lg border border-border text-foreground hover:text-primary transition-colors"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Right nav button */}
          <AnimatePresence>
            {canScrollRight && (
              <motion.button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-lg border border-border text-foreground hover:text-primary transition-colors"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Scrollable cards */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 px-1 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {credentials.map((cert, idx) => (
              <motion.div
                key={cert.id}
                className="flex-shrink-0 w-[300px] md:w-[340px] snap-start"
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 30, scale: 0.98 }
                }
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <motion.div
                  className="group cursor-pointer rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all"
                  whileHover={{ y: -4 }}
                  onClick={() => openModal(cert)}
                >
                  {/* Image */}
                  <div className="relative w-full aspect-[4/3] bg-muted overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="340px"
                    />
                    <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-primary shadow-sm">
                      <Award className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground text-sm truncate">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{cert.issuer}</p>
                    <p className="mt-0.5 text-xs text-primary/70">{cert.date}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ImageModal item={modalItem} isOpen={!!modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
