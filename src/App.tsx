import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Ghost, Sparkles } from "lucide-react";

export default function App() {
  const [isMemeMode, setIsMemeMode] = useState(false);

  // Custom cursor effect
  useEffect(() => {
    const cursor = document.createElement("div");
    cursor.className = "fixed w-4 h-4 bg-primary rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100 ease-out hidden md:block";
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX - 8}px`;
      cursor.style.top = `${e.clientY - 8}px`;
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.removeChild(cursor);
    };
  }, []);

  return (
    <div className={`min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground ${isMemeMode ? 'meme-mode' : ''}`}>
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="container mx-auto px-4 py-12 flex justify-center">
          <Button 
            variant="outline" 
            onClick={() => setIsMemeMode(!isMemeMode)}
            className={`rounded-full border-2 transition-all gap-2 ${isMemeMode ? 'border-secondary text-secondary shadow-[0_0_15px_rgba(255,0,122,0.5)]' : 'border-primary text-primary'}`}
          >
            {isMemeMode ? <Sparkles className="w-4 h-4" /> : <Ghost className="w-4 h-4" />}
            {isMemeMode ? "Meme Mode: ON (Peak Fiction)" : "Enable Meme Mode"}
          </Button>
        </div>

        <Experience />
        <Projects />
        <Skills />
        
        {/* About / Contact Section */}
        <section id="about" className="py-24 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold tracking-tighter mb-8 italic">
                Let's Build Something <span className="text-primary underline decoration-wavy">Cracked</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-12">
                Whether you need a high-performance web app or just want to talk about the latest seasonal anime, 
                I'm your guy. My DMs are always open for peak opportunities.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <a 
                  href="mailto:azkaandyaaa@gmail.com" 
                  className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-2xl wibu-glow hover:scale-105 transition-transform"
                >
                  Send an Owl (Email)
                </a>
                <a 
                  href="https://www.linkedin.com/in/azkaxism" 
                  target="_blank"
                  rel="noreferrer"
                  className="px-8 py-4 bg-muted border border-border font-bold rounded-2xl hover:bg-muted/80 transition-colors"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Meme Mode Overlay Effects */}
      <AnimatePresence>
        {isMemeMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
          >
            {/* Manga Speed Lines Overlay */}
            <div className="absolute inset-0 speed-lines opacity-20" />
            
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "110%", x: `${Math.random() * 100}%` }}
                animate={{ y: "-10%" }}
                transition={{ 
                  duration: 1 + Math.random() * 2, 
                  repeat: Infinity, 
                  delay: Math.random() * 3,
                  ease: "linear"
                }}
                className="absolute text-6xl font-black text-primary/40 select-none italic"
              >
                {["NANI?!", "PEAK!", "SUGOI!", "CRACKED!", "WIBU!", "FICTION!"][Math.floor(Math.random() * 6)]}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
