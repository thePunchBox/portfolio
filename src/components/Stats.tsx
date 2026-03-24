import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const stats = [
  { number: "1.1k+", label: "Designers", sublabel: "My design assets on the Figma Community are trusted and used by over 1.1k professionals globally." },
  { number: "3+", label: "Foundational Roles", sublabel: "From Founding Designer at Raftar to CTO at Tajdeed, I've led product vision from zero to one." },
  { number: "E2E", label: "Delivery", sublabel: "Shipping cross-platform solutions (iOS, Android, Web) for projects like Sentinel Kids." },
];

export default function Stats() {
  return (
    <section id="resume" className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Impact & Reach</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4">
            Driving <span className="font-display italic">impact</span>
          </h2>
          <p className="text-muted max-w-md text-sm md:text-base">
            Bridging the gap between complex engineering and high-level product design to deliver scalable solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={cn(
                "flex flex-col border border-stroke p-8 md:p-10 rounded-3xl bg-surface/30 hover:bg-surface transition-colors duration-300",
                i === 2 ? "sm:col-span-2 lg:col-span-1" : ""
              )}
            >
              <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-medium tracking-tighter mb-8">
                {stat.number}
              </div>
              <div className="w-full h-px bg-stroke mb-8" />
              <h3 className="text-xl md:text-2xl font-bold mb-2">{stat.label}</h3>
              <p className="text-sm text-muted">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
