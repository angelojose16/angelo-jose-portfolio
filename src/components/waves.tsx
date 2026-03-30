'use client';

export function WaveDivider({
  variant = 'teal',
  flip = false,
  className = '',
}: {
  variant?: 'teal' | 'accent' | 'muted';
  flip?: boolean;
  className?: string;
}) {
  const colors: Record<string, { light: string; dark: string }> = {
    teal: { light: '#e6f7f5', dark: '#d0ede9' },
    accent: { light: '#fef3e2', dark: '#fde5c5' },
    muted: { light: '#f0faf9', dark: '#e5f4f2' },
  };

  const color = colors[variant] || colors.teal;

  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-auto"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill={color.light}
          d="M0,40 C360,100 720,0 1080,60 C1260,90 1380,30 1440,50 L1440,120 L0,120 Z"
        />
        <path
          fill={color.dark}
          d="M0,60 C240,20 480,100 720,50 C960,0 1200,80 1440,40 L1440,120 L0,120 Z"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export function HeroWaves({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* Top wave */}
      <svg
        className="absolute top-0 left-0 w-full animate-wave-drift"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '40%' }}
      >
        <path
          fill="oklch(0.95 0.04 175 / 0.3)"
          d="M0,160 C320,220 480,60 720,120 C960,180 1200,40 1440,100 L1440,0 L0,0 Z"
        />
      </svg>

      {/* Middle wave */}
      <svg
        className="absolute top-0 left-0 w-full animate-wave-drift-reverse"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '50%' }}
      >
        <path
          fill="oklch(0.80 0.16 75 / 0.15)"
          d="M0,200 C360,120 600,280 900,180 C1100,100 1300,240 1440,160 L1440,0 L0,0 Z"
        />
      </svg>

      {/* Bottom wave */}
      <svg
        className="absolute bottom-0 left-0 w-full animate-wave-float"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ height: '35%' }}
      >
        <path
          fill="oklch(0.55 0.14 175 / 0.08)"
          d="M0,250 C240,200 480,300 720,240 C960,180 1200,280 1440,220 L1440,320 L0,320 Z"
        />
      </svg>

      {/* Blob decorations */}
      <div
        className="absolute top-1/4 -left-32 w-64 h-64 opacity-20 animate-blob-morph"
        style={{ background: 'oklch(0.65 0.12 175)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute top-1/2 -right-24 w-48 h-48 opacity-15 animate-blob-morph"
        style={{ background: 'oklch(0.80 0.16 75)', filter: 'blur(50px)', animationDelay: '-3s' }}
      />
      <div
        className="absolute bottom-1/4 left-1/3 w-56 h-56 opacity-10 animate-blob-morph"
        style={{ background: 'oklch(0.55 0.14 175)', filter: 'blur(55px)', animationDelay: '-6s' }}
      />
    </div>
  );
}
