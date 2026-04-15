import React from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Rocket, Sparkles, Code2, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden galaxy-bg text-white">
      {/* Nebula effects */}
      <div className="nebula" />
      
      {/* Halftone background */}
      <div className="absolute inset-0 halftone pointer-events-none opacity-20" />
      
      {/* Speed lines overlay */}
      <div className="absolute inset-0 speed-lines pointer-events-none opacity-10" />

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left relative"
          >
            {/* Manga SFX */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-10 -left-10 text-6xl font-black text-primary/30 select-none pointer-events-none hidden lg:block"
            >
              ドドド
            </motion.div>

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-none border-4 border-black dark:border-white bg-secondary text-white text-sm font-black mb-6 transform -rotate-2">
              <Sparkles className="w-4 h-4" />
              <span className="uppercase tracking-widest">Level 99 Frontend Dev</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9] uppercase italic">
              AZKA <br />
              <span className="text-primary bg-black dark:bg-white px-4 py-2 inline-block transform rotate-1">ANDYA</span> <br />
              <span className="text-secondary underline decoration-[10px] decoration-black dark:decoration-white">SAFIRA</span>
            </h1>
            
            <div className="speech-bubble mb-8 max-w-xl mx-auto lg:mx-0 transform rotate-1 bg-black/80 border-white text-white after:border-t-black/80">
              <p className="text-lg font-bold">
                "I'm a frontend developer with over 4 years of experience bringing sleek, user-friendly web and mobile apps to life. Proficient in React, Next.js, and React Native." 
                <span className="text-primary"> - The Peak Dev.</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
              <Button size="lg" className="h-16 px-10 text-xl font-black manga-panel rounded-none bg-primary text-black hover:bg-primary/90">
                VIEW MY SAGA <Rocket className="ml-2 w-6 h-6" />
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-black manga-panel rounded-none bg-white text-black hover:bg-gray-100">
                SKILLS <Zap className="ml-2 w-6 h-6 text-yellow-500" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="flex-1 relative"
          >
            {/* Manga Panel for Image */}
            <div className="relative w-full aspect-[3/4] max-w-md mx-auto manga-panel overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/anime-dev/800/1200" 
                alt="Anime Dev" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* SFX Overlay */}
              <div className="absolute top-4 right-4 text-5xl font-black text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] italic">
                NANI?!
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 bg-black text-white">
                <p className="text-xs font-bold uppercase tracking-widest mb-1 opacity-70">Current Mission</p>
                <p className="text-2xl font-black italic">OPTIMIZING THE UNIVERSE</p>
              </div>
            </div>

            {/* Floating Sound Effects */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-10 -right-10 bg-white text-black border-4 border-black p-4 font-black text-2xl transform rotate-12"
            >
              ゴゴゴ
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Terminal({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
}
