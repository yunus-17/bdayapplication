import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Intro from './components/Intro';
import AmmiGallery from './components/AmmiGallery';
import MessageGenerator from './components/MessageGenerator';
import FinalSurprise from './components/FinalSurprise';
import BackgroundEffects from './components/BackgroundEffects';
import './App.css';

function App() {
  const [showMainContent, setShowMainContent] = useState(false);
  const audioRef = useRef(null);

  // Background Audio Management
  useEffect(() => {
    if (showMainContent && audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(e => console.log("Audio autoplay blocked:", e));
    }
  }, [showMainContent]);

  return (
    <div className="relative min-h-screen selection:bg-pink-500/30">
      {/* Background Atmosphere */}
      <BackgroundEffects />

      {/* Hidden Audio Player */}
      <audio
        ref={audioRef}
        loop
        src="/images/Remo Happy Birthday Bgm.mp3"
      />

      <AnimatePresence mode="wait">
        {!showMainContent ? (
          <Intro key="intro" onFinish={() => setShowMainContent(true)} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="relative z-10 w-full"
          >
            {/* 1100px Centered Flow */}
            <div className="max-container flex flex-col items-center">

              {/* Personal Gallery Section */}
              <section className="section-full w-full">
                <AmmiGallery />
              </section>

              {/* Message Surprise Section */}
              <section className="section-full w-full">
                <MessageGenerator />
              </section>

              {/* Grand Final Surprise */}
              <section className="section-full w-full mb-32">
                <FinalSurprise />
              </section>

            </div>

            {/* Subtle floating navigation guide */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="fixed bottom-12 left-1/2 -translate-x-1/2 pointer-events-none"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/40">Scroll Down for More</span>
                <div className="w-px h-16 bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
              </div>
            </motion.div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
