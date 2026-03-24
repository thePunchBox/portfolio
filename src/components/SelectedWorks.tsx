import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  { slug: "sentinel-kids", title: "Sentinel Kids", image: "https://picsum.photos/seed/sentinel/800/600", gradient: "from-violet-500 via-fuchsia-400/60 via-indigo-500/60 to-transparent", scope: ["UX Research", "Multi-App Ecosystem", "Parent/Child Flow Design"] },
  { slug: "reyard", title: "ReYard", image: "https://picsum.photos/seed/reyard/800/600", gradient: "from-sky-500 via-blue-400/60 to-transparent", scope: ["Brand Strategy", "Digital Marketplace UX", "Hackathon Winner"] },
  { slug: "imat-pro", title: "IMAT Pro", image: "https://picsum.photos/seed/imat/800/600", gradient: "from-emerald-500 via-emerald-300/60 via-teal-500/60 to-transparent", scope: ["Visual Identity", "EdTech Product Design"] },
  { slug: "design-systems", title: "Design Systems", image: "https://picsum.photos/seed/systems/800/600", gradient: "from-amber-500 via-amber-300/60 via-orange-500/60 to-transparent", scope: ["Tokenization", "Shopify Theme Dev", "Scalable UI Kits"] },
];

export default function SelectedWorks() {
  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Key Case Studies</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="text-muted max-w-md text-sm md:text-base">
              A selection of projects I've worked on, focusing on end-to-end delivery and scalable design.
            </p>
          </div>

          <button className="hidden md:inline-flex items-center gap-2 group relative rounded-full text-sm px-6 py-3 hover:scale-105 transition-transform duration-300 overflow-hidden p-[1px]">
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 bg-bg rounded-full px-6 py-3 flex items-center gap-2">
              View all work <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={cn(
                "group relative bg-surface border border-stroke rounded-3xl overflow-hidden cursor-pointer",
                (i === 0 || i === 3) ? "md:col-span-7" : "md:col-span-5",
                "aspect-[4/3] md:aspect-auto",
                (i === 1 || i === 2) ? "md:h-full" : "md:aspect-[4/3]"
              )}
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 brightness-75 group-hover:brightness-100"
                referrerPolicy="no-referrer"
              />
              <div
                className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none"
                style={{
                  backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
                  backgroundSize: "4px 4px",
                }}
              />
              
              <div className="absolute inset-0 bg-bg/70 opacity-0 group-hover:opacity-100 backdrop-blur-lg transition-all duration-500 flex flex-col items-center justify-center p-6 text-center">
                <div className="relative p-[1px] rounded-full overflow-hidden transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 mb-6">
                  <div className="absolute inset-0 accent-gradient animate-gradient-shift" />
                  <div className="relative z-10 bg-text-primary text-bg px-6 py-3 rounded-full flex items-center gap-2">
                    <span className="text-sm font-medium">View —</span>
                    <span className="font-display italic text-lg">{project.title}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.scope.map((tag, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 rounded-full border border-stroke bg-surface/50 text-text-primary backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
