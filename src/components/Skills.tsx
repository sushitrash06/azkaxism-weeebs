import { motion } from "motion/react";
import { Code2, Cpu, Layout, Smartphone, Database, Globe, Zap, Terminal } from "lucide-react";

const skills = [
  { name: "React.js", icon: <Code2 className="w-6 h-6" />, level: "Peak", color: "text-blue-400" },
  { name: "Next.js", icon: <Globe className="w-6 h-6" />, level: "Master", color: "text-white" },
  { name: "TypeScript", icon: <Terminal className="w-6 h-6" />, level: "Expert", color: "text-blue-600" },
  { name: "React Native", icon: <Smartphone className="w-6 h-6" />, level: "Advanced", color: "text-purple-400" },
  { name: "Tailwind CSS", icon: <Layout className="w-6 h-6" />, level: "Master", color: "text-cyan-400" },
  { name: "Node.js", icon: <Cpu className="w-6 h-6" />, level: "Solid", color: "text-green-500" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden speed-lines">
      <div className="absolute inset-0 halftone opacity-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black tracking-tighter uppercase italic mb-4">
            My <span className="text-secondary">STAND</span> Power
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-bold">
            I've spent years grinding in the dungeon of documentation to unlock these legendary abilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: "spring" }}
              className="manga-panel p-8 flex items-center gap-6 group"
            >
              <div className={`p-4 border-4 border-black dark:border-white bg-background ${skill.color} group-hover:scale-110 transition-transform`}>
                {skill.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-2xl font-black uppercase italic">{skill.name}</h3>
                  <span className="text-xs font-black uppercase tracking-widest text-primary">{skill.level}</span>
                </div>
                
                <div className="h-4 w-full bg-muted border-2 border-black dark:border-white overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "90%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-primary border-r-2 border-black dark:border-white"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Meme Quote */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-24 p-12 manga-panel bg-primary text-black text-center max-w-4xl mx-auto transform -rotate-1"
        >
          <div className="absolute -top-10 -left-10 text-8xl font-black opacity-10 italic select-none">
            " "
          </div>
          <p className="text-3xl font-black uppercase italic mb-6 leading-tight">
            "I don't just write code. I write poetry that the machine understands... <br />
            <span className="bg-black text-white px-2">AND IT'S PEAK!</span>"
          </p>
          <p className="text-sm font-black uppercase tracking-widest opacity-70">
            — THE FRONTEND HOKAGE
          </p>
        </motion.div>
      </div>
    </section>
  );
}
