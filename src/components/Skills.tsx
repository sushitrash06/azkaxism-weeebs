import { motion } from "motion/react";
import { Code2, Cpu, Layout, Smartphone, Database, Globe, Zap, Terminal, Shield, Sword, Gauge, Brain, Heart, Zap as Speed } from "lucide-react";

const skills = [
  { name: "React", icon: <Code2 className="w-4 h-4" />, value: 14, label: "HP" },
  { name: "Next.js", icon: <Globe className="w-4 h-4" />, value: 13, label: "ATK" },
  { name: "TS", icon: <Terminal className="w-4 h-4" />, value: 15, label: "DEF" },
  { name: "Native", icon: <Smartphone className="w-4 h-4" />, value: 11, label: "SP.ATK" },
  { name: "Tailwind", icon: <Layout className="w-4 h-4" />, value: 14, label: "SP.DEF" },
  { name: "Node", icon: <Cpu className="w-4 h-4" />, value: 10, label: "SPD" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden galaxy-bg">
      <div className="nebula" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-2 text-white">
            <span className="text-primary">0001</span> AZKA POKÉDEX
          </h2>
          <div className="h-1 w-32 bg-primary mx-auto" />
        </div>

        <div className="max-w-6xl mx-auto pokedex-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Info */}
            <div className="lg:col-span-3 space-y-6">
              <div className="pokedex-panel">
                <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-3">Tipe</h3>
                <div className="flex gap-2">
                  <span className="px-4 py-1 bg-orange-600 text-white text-xs font-bold rounded-full border border-white/20">Frontend</span>
                  <span className="px-4 py-1 bg-blue-600 text-white text-xs font-bold rounded-full border border-white/20">Wibu</span>
                </div>
              </div>

              <div className="pokedex-panel">
                <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-3">Kelemahan</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-900/50 text-cyan-400 text-[10px] font-bold rounded-md border border-cyan-400/30">Rumput</span>
                  <span className="px-3 py-1 bg-red-900/50 text-red-400 text-[10px] font-bold rounded-md border border-red-400/30">Deadline</span>
                  <span className="px-3 py-1 bg-yellow-900/50 text-yellow-400 text-[10px] font-bold rounded-md border border-yellow-400/30">Kopi Abis</span>
                </div>
              </div>

              <div className="pokedex-panel bg-primary/10 border-primary/30">
                <p className="text-xs font-bold text-white leading-relaxed">
                  "Frontend yang berkobar di editor Azka adalah perwujudan vitalitasnya. Kodingannya melemah ketika ia tidak disemangati waifu."
                </p>
              </div>
            </div>

            {/* Center Column: Character Circle */}
            <div className="lg:col-span-6 flex justify-center py-8">
              <div className="pokedex-circle">
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1],
                    rotate: [0, 2, -2, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative z-10"
                >
                  <img 
                    src="https://picsum.photos/seed/azka-poke/400/400" 
                    alt="Azka" 
                    className="w-48 h-48 object-cover rounded-full border-4 border-white/20 grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                
                {/* Scanning lines */}
                <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                  <motion.div 
                    animate={{ y: [-280, 280] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-full h-1 bg-primary/40 blur-sm"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Stats Info */}
            <div className="lg:col-span-3 space-y-6">
              <div className="pokedex-panel">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] font-black text-primary uppercase">Tinggi</h4>
                    <p className="text-lg font-black text-white">1.7 m</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-primary uppercase">Kategori</h4>
                    <p className="text-sm font-black text-white">Peak Dev</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-primary uppercase">Berat</h4>
                    <p className="text-lg font-black text-white">65 kg</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-primary uppercase">Jenis</h4>
                    <p className="text-sm font-black text-white">Fullstack-ish</p>
                  </div>
                </div>
              </div>

              <div className="pokedex-panel">
                <h3 className="text-xs font-black text-primary uppercase tracking-widest mb-3">Ability</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                  <p className="text-sm font-black text-white">Kobar Koding <span className="text-primary">?</span></p>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Row: Stat Bars */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
              {skills.map((skill, i) => (
                <div key={i} className="stat-bar-container">
                  <div className="stat-bar">
                    {[...Array(15)].map((_, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: (i * 0.1) + (idx * 0.05) }}
                        className={`stat-segment ${idx < skill.value ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-primary mb-1">{skill.icon}</div>
                    <p className="text-[10px] font-black text-white uppercase tracking-tighter">{skill.label}</p>
                    <p className="text-[8px] font-bold text-white/50 uppercase">{skill.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend Quote */}
        <div className="mt-16 text-center">
          <p className="text-xs font-black text-primary uppercase tracking-[0.5em] animate-pulse">
            SYSTEM STATUS: OPTIMIZED
          </p>
        </div>
      </div>
    </section>
  );
}
