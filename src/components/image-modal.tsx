'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useCallback, useState } from 'react';
import { ModalItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface ImageModalProps {
  item: ModalItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ImageModal({ item, isOpen, onClose }: ImageModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      }
    },
    [onClose, isFullscreen]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
      setIsFullscreen(false);
    };
  }, [isOpen, handleEscape]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fullscreen image overlay */}
          <AnimatePresence>
            {isFullscreen && (
              <motion.div
                className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsFullscreen(false)}
              >
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white shadow-lg transition-colors hover:bg-white/20"
                  aria-label="Exit fullscreen"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="relative w-full h-full p-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal content */}
            <motion.div
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top bar: close + view photo */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button
                  onClick={() => {
                    if (typeof window !== 'undefined' && item?.image) {
                      window.open(item.image, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="flex h-10 items-center gap-2 rounded-full bg-white/90 px-4 text-foreground shadow-lg text-sm font-medium transition-colors hover:bg-white hover:text-primary"
                  aria-label="Open photo in new tab"
                >
                  <ExternalLink className="h-4 w-4" />
                  View Photo
                </button>
                <button
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-lg transition-colors hover:bg-white hover:text-primary"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image — object-contain so the full image shows without cropping */}
              <div className="relative w-full aspect-video bg-muted overflow-hidden rounded-t-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 896px"
                  priority
                />
              </div>

              {/* Info */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <p className="mt-1 text-muted-foreground text-sm md:text-base">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                  {item.date && (
                    <span className="shrink-0 text-xs md:text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                      {item.date}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-foreground/80 leading-relaxed text-sm md:text-base">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
