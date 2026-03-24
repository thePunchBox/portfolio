import { motion } from "framer-motion";

const stats = [
  { number: "20+", label: "Years Experience", sublabel: "In the web design industry field." },
  { number: "95+", label: "Projects Done", sublabel: "Around worldwide in last five years." },
  { number: "200%", label: "Satisfied Clients", sublabel: "With a great experience and results." },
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
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Stats & Facts</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4">
            Making an <span className="font-display italic">impact</span>
          </h2>
          <p className="text-muted max-w-md text-sm md:text-base">
            Numbers that represent the dedication, experience, and successful outcomes delivered over the years.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              className={i === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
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
