import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Education() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Tech & Education</span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-4">
            Knowledge <span className="font-display italic">& tools</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-4 border border-stroke p-8 md:p-10 rounded-3xl bg-surface/30 hover:bg-surface transition-colors duration-300"
          >
            <h3 className="text-xl md:text-2xl font-bold">Engineering</h3>
            <div className="w-full h-px bg-stroke" />
            <p className="text-muted">
              B.E. in Software Engineering, MUET (Class of 2026).
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-4 border border-stroke p-8 md:p-10 rounded-3xl bg-surface/30 hover:bg-surface transition-colors duration-300"
          >
            <h3 className="text-xl md:text-2xl font-bold">Toolkit</h3>
            <div className="w-full h-px bg-stroke" />
            <p className="text-muted">
              Figma (Community Creator), Adobe Creative Suite, React, Next.js, Shopify Liquid.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col gap-4 border border-stroke p-8 md:p-10 rounded-3xl bg-surface/30 hover:bg-surface transition-colors duration-300"
          >
            <h3 className="text-xl md:text-2xl font-bold">Interests</h3>
            <div className="w-full h-px bg-stroke" />
            <p className="text-muted">
              Tech Storytelling, Mr. Robot, and building digital tools for the community.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
