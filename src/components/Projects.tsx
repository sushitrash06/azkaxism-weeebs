import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Wibuverse",
    description: "A platform for wibu creators and fans. Sliced UI/UX designs using Next.js and integrated with backend for real-time data display.",
    tags: ["Next.js", "Material UI", "Redux"],
    image: "https://picsum.photos/seed/wibuverse/600/400",
    link: "#",
    github: "#",
    featured: true
  },
  {
    title: "Justcv.me",
    description: "Leading platform for publishing and marketing resumes. Sliced UI/UX using React.js and Next.js with complex API integrations.",
    tags: ["React", "Tailwind", "Zustand"],
    image: "https://picsum.photos/seed/justcv/600/400",
    link: "#",
    github: "#",
    featured: true
  },
  {
    title: "Pinjam Win Win",
    description: "Personal loan application for Sapphire Skyscraper. Managed frontend development ensuring responsive interfaces and high performance.",
    tags: ["Vue.js", "Next.js", "Kotlin"],
    image: "https://picsum.photos/seed/loan/600/400",
    link: "#",
    github: "#",
    featured: false
  },
  {
    title: "Barito Revamp",
    description: "CMS Landing Page with SEO optimization, backend integration, and deployment to AWS.",
    tags: ["Next.js", "TypeScript", "AWS"],
    image: "https://picsum.photos/seed/barito/600/400",
    link: "#",
    github: "#",
    featured: false
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30 relative">
      <div className="absolute inset-0 halftone opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="relative">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="absolute -top-12 -left-6 text-4xl font-black text-secondary/20 italic"
            >
              KARYA-KARYA
            </motion.div>
            <h2 className="text-6xl font-black tracking-tighter uppercase italic">
              My <span className="text-primary">PEAK</span> Saga
            </h2>
            <p className="text-muted-foreground max-w-xl font-bold mt-2">
              Every project is a chapter in my journey to become the ultimate Hokage of Frontend.
            </p>
          </div>
          <Button variant="outline" className="manga-panel rounded-none font-black uppercase tracking-widest">
            View Archives <ExternalLink className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <div className="manga-panel h-full overflow-hidden flex flex-col group">
                <div className="relative aspect-video overflow-hidden border-b-4 border-black dark:border-white">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge className="rounded-none border-2 border-black bg-primary text-black font-black uppercase">
                      {project.featured ? "FEATURED ARC" : "SIDE QUEST"}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-tighter border-2 border-black dark:border-white px-2 py-0.5">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-3xl font-black uppercase italic mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm font-bold text-muted-foreground mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-black/10 dark:border-white/10">
                    <div className="flex gap-4">
                      <Github className="w-5 h-5 cursor-pointer hover:text-primary" />
                      <ExternalLink className="w-5 h-5 cursor-pointer hover:text-primary" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest text-primary">
                      Read More →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
