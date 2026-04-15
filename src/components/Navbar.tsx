import { motion } from "motion/react";
import { Github, Twitter, Linkedin, Menu, X, Rocket, Code, Terminal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b-4 border-black dark:border-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="w-10 h-10 border-4 border-black dark:border-white bg-primary flex items-center justify-center transform -rotate-3"
            >
              <Terminal className="text-black w-6 h-6" />
            </motion.div>
            <span className="font-heading font-black text-2xl tracking-tighter uppercase italic">
              AZKA<span className="text-primary bg-black dark:bg-white px-1 ml-1">DEV</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {["Home", "Projects", "Skills", "About"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-black uppercase tracking-widest hover:text-primary transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-1 bg-primary transition-all group-hover:w-full" />
                </a>
              ))}
              <Button size="sm" className="manga-panel rounded-none bg-secondary text-white font-black uppercase tracking-widest px-6">
                HIRE ME!
              </Button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 border-4 border-black dark:border-white bg-white text-black"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {["Home", "Projects", "Skills", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-muted"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="px-3 py-2">
              <Button className="w-full wibu-glow">Hire Me (Pls)</Button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
