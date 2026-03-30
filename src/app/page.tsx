import { Navigation } from '@/components/navigation';
import { Hero } from '@/components/hero';
import { WaveDivider } from '@/components/waves';
import { About } from '@/components/about';
import { Skills } from '@/components/skills';
import { Experience } from '@/components/experience';
import { Credentials } from '@/components/credentials';
import { Works } from '@/components/works';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <WaveDivider variant="teal" className="mt-[-1px]" />
      <About />
      <WaveDivider variant="accent" />
      <Skills />
      <WaveDivider variant="muted" flip />
      <Experience />
      <WaveDivider variant="teal" />
      <Credentials />
      <WaveDivider variant="accent" flip />
      <Works />
      <WaveDivider variant="muted" />
      <Contact />
      <Footer />
    </main>
  );
}
