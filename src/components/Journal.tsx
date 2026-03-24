import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const experiences = [
  { company: "Samarix", role: "UI/UX Designer", description: "Focusing on user-centric solutions and design-to-development handoffs.", date: "Jan 2026 – Present", image: "https://picsum.photos/seed/samarix/100/100" },
  { company: "Tajdeed", role: "CTO & Lead UI/UX Designer", description: "Architecting both the technical stack and the visual language.", date: "2024 – 2025", image: "https://picsum.photos/seed/tajdeed/100/100" },
  { company: "Raftar", role: "Co-founder & UI/UX Designer", description: "Building brand identity and MVP interfaces.", date: "2023 – 2024", image: "https://picsum.photos/seed/raftar/100/100" },
];

export default function Experience() {
  return (
    <section className="bg-bg py-16 md:py-24">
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
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Professional Experiences</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4">
              Career <span className="font-display italic">journey</span>
            </h2>
            <p className="text-muted max-w-md text-sm md:text-base">
              A timeline of my professional roles, bridging design and engineering.
            </p>
          </div>

          <button className="hidden md:inline-flex items-center gap-2 group relative rounded-full text-sm px-6 py-3 hover:scale-105 transition-transform duration-300 overflow-hidden p-[1px]">
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 bg-bg rounded-full px-6 py-3 flex items-center gap-2">
              View all <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </motion.div>

        <div className="flex flex-col gap-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className="group flex flex-row items-center gap-4 sm:gap-6 p-4 sm:p-6 bg-surface/30 hover:bg-surface border border-stroke rounded-full transition-colors duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 sm:w-[100px] sm:h-[100px] rounded-full overflow-hidden flex-shrink-0 relative">
                <img
                  src={exp.image}
                  alt={exp.company}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border border-stroke rounded-full transition-colors duration-300 group-hover:border-white/20" />
              </div>

              <div className="flex-grow flex flex-col lg:flex-row lg:items-center gap-1 sm:gap-6">
                <div className="flex flex-col">
                  <h3 className="text-base sm:text-lg md:text-2xl font-medium transition-transform duration-300 group-hover:translate-x-1">
                    {exp.company}
                  </h3>
                  <span className="text-sm text-text-primary/80 font-display italic">{exp.role}</span>
                </div>
                
                <div className="hidden lg:block flex-grow h-px bg-stroke/30" />
                
                <div className="flex flex-col lg:items-end gap-1">
                  <span className="text-xs sm:text-sm text-muted max-w-[250px] lg:text-right line-clamp-2">{exp.description}</span>
                  <span className="text-xs text-muted/70">{exp.date}</span>
                </div>
              </div>

              <div className="hidden sm:flex w-10 h-10 rounded-full border border-stroke items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-text-primary group-hover:text-bg">
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
