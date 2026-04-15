import { Github, Twitter, Linkedin, Heart, Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
                <span className="text-[10px] font-black text-primary-foreground">A</span>
              </div>
              <span className="font-heading font-bold text-lg tracking-tighter uppercase">
                AZKA<span className="text-primary">DEV</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground text-center md:text-left">
              Frontend Developer based in Bekasi, Indonesia. <br />
              Building peak digital experiences since 2017.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/azkaxism" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="text-sm font-medium flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-secondary fill-secondary" /> by Azka Andya Safira
            </p>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
              © 2026 AZKADEV • All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
