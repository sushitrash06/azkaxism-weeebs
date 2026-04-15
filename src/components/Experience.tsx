import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Associate Application Developer (Frontend)",
    company: "PT Metrodata Electronics Tbk",
    period: "Nov 2024 – Present",
    location: "Indonesia",
    description: "Managed frontend development in PT JASA MARGA PERSERO Tbk Projects. Sliced UI/UX designs using Next.js and collaborated with backend developers.",
    tech: ["React.js", "Next.js", "Vite", "Jotai", "Jenkins"]
  },
  {
    role: "Frontend Developer",
    company: "Sapphire Skyscraper Financial Technology Pte Ltd",
    period: "Aug 2023 – Nov 2024",
    location: "Singapore / Remote",
    description: "Managed frontend development of 'Pinjam win win' personal loan application. Led a team of 3-6 members and managed deployment pipelines via Jenkins.",
    tech: ["Vue.js", "Next.js", "Kotlin", "Jotai", "Jenkins"]
  },
  {
    role: "Frontend Developer",
    company: "PT Barito Integra Teknologi",
    period: "Feb 2022 – Aug 2023",
    location: "Indonesia",
    description: "Slicing UI/UX designs using React.js, Next.js, and TypeScript. API integration with GraphQL and managing git workflows.",
    tech: ["React.js", "Next.js", "TypeScript", "GraphQL", "AWS"]
  },
  {
    role: "Frontend Engineer",
    company: "Dattabot",
    period: "Feb 2021 – Feb 2022",
    location: "Indonesia",
    description: "Slicing UI/UX designs using React.js and React Native. Performing API integration and managing server-side data.",
    tech: ["React.js", "React Native", "Redux", "Material UI"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 halftone opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        <div className="mb-16">
          <h2 className="text-6xl font-black tracking-tighter uppercase italic">
            My <span className="text-primary">BATTLE</span> History
          </h2>
          <p className="text-muted-foreground max-w-xl font-bold mt-2">
            The chronicles of my professional journey through the tech industry.
          </p>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="manga-panel p-8 relative group hover:bg-muted/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-3xl font-black uppercase italic text-primary group-hover:text-secondary transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm font-bold opacity-70">
                    <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {exp.company}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {exp.period}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {exp.location}</span>
                  </div>
                </div>
                <div className="text-6xl font-black opacity-5 italic select-none hidden md:block">
                  0{experiences.length - index}
                </div>
              </div>

              <p className="text-muted-foreground font-bold mb-6 max-w-3xl">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map(t => (
                  <span key={t} className="text-[10px] font-black uppercase tracking-tighter border-2 border-black dark:border-white px-2 py-0.5 bg-background">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
