'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contributions from '@/components/Contributions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Preloader = dynamic(() => import('@/components/Preloader'), { ssr: false });
const LenisProvider = dynamic(() => import('@/components/LenisProvider'), { ssr: false });
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), { ssr: false });

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
  }, []);

  return (
    <>
      {/* Preloader sits as a fixed overlay on top — slides up when done */}
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomCursor />

      {/* Main content is ALWAYS mounted at full opacity behind the preloader.
          This means Hero/TextMaskReveal is already initialized and interactive
          the instant the preloader slides away. */}
      <LenisProvider>
        <div>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contributions />
            <Contact />
          </main>
          <Footer />
        </div>
      </LenisProvider>
    </>
  );
}
