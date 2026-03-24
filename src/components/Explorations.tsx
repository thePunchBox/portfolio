import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const explorations = [
  { id: 1, title: "Minimalist UI Kit", category: "Figma Community", image: "https://picsum.photos/seed/ui/600/600" },
  { id: 2, title: "E-Commerce Components", category: "Design System", image: "https://picsum.photos/seed/ecommerce/600/600" },
  { id: 3, title: "Dashboard Layouts", category: "Web App", image: "https://picsum.photos/seed/dashboard/600/600" },
  { id: 4, title: "Mobile App Wireframes", category: "Prototyping", image: "https://picsum.photos/seed/wireframe/600/600" },
  { id: 5, title: "Typography Scale", category: "Design System", image: "https://picsum.photos/seed/typography/600/600" },
  { id: 6, title: "Color Palettes", category: "Branding", image: "https://picsum.photos/seed/color/600/600" },
];

export default function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;

    if (!section || !content || !leftCol || !rightCol) return;

    const ctx = gsap.context(() => {
      // Pin the center content
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });

      // Parallax columns
      gsap.fromTo(
        leftCol,
        { y: "10vh" },
        {
          y: "-120vh",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rightCol,
        { y: "40vh" },
        {
          y: "-100vh",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[300vh] bg-bg overflow-hidden">
      <div
        ref={contentRef}
        className="absolute inset-0 h-screen flex flex-col items-center justify-center z-10 pointer-events-none"
      >
        <div className="text-center px-4">
          <div className="text-xs text-muted uppercase tracking-[0.3em] mb-6">
            Figma Community
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight mb-6">
            Design <span className="font-display italic">assets</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-sm md:text-base mb-10">
            My design assets on the Figma Community are trusted and used by over 1.1k professionals globally.
          </p>
          
          <button className="pointer-events-auto inline-flex items-center gap-2 group relative rounded-full text-sm px-6 py-3 hover:scale-105 transition-transform duration-300 overflow-hidden p-[1px]">
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 bg-bg rounded-full px-6 py-3 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-[#f24e1e] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white/50" />
              </div>
              View on Figma <ArrowUpRight className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      <div className="relative z-20 max-w-[1400px] mx-auto px-6 md:px-10 h-full pointer-events-none">
        <div className="grid grid-cols-2 gap-4 sm:gap-12 md:gap-40 h-full">
          <div ref={leftColRef} className="flex flex-col gap-8 sm:gap-12 md:gap-32 items-end will-change-transform">
            <div className="h-[20vh]" />
            {explorations.filter((_, i) => i % 2 === 0).map((item) => (
              <ExplorationCard key={item.id} item={item} onClick={() => setSelectedImage(item.image)} />
            ))}
          </div>
          <div ref={rightColRef} className="flex flex-col gap-8 sm:gap-12 md:gap-32 items-start will-change-transform">
            <div className="h-[40vh]" />
            {explorations.filter((_, i) => i % 2 !== 0).map((item) => (
              <ExplorationCard key={item.id} item={item} onClick={() => setSelectedImage(item.image)} />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface border border-stroke flex items-center justify-center text-muted hover:text-text-primary transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Exploration"
              className="max-w-full max-h-full object-contain aspect-[16/10] rounded-2xl"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ExplorationCard({ item, onClick }: { key?: number; item: any; onClick: () => void }) {
  const rotation = (item.id % 2 === 0 ? 1 : -1) * (1.5 + (item.id % 3));

  return (
    <div
      className="relative aspect-square w-full max-w-[320px] pointer-events-auto cursor-pointer group"
      style={{ transform: `rotate(${rotation}deg)` }}
      onClick={onClick}
    >
      <div className="absolute -inset-4 rounded-[40px] border border-stroke bg-surface/50 transition-colors duration-500 group-hover:border-white/20" />
      
      <div className="relative w-full h-full rounded-[24px] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay pointer-events-none" />
        <div
          className="absolute inset-0 opacity-30 mix-blend-multiply pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
            backgroundSize: "4px 4px",
          }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="text-xs text-accent uppercase tracking-wider mb-2">{item.category}</div>
            <h3 className="text-xl font-display italic text-white">{item.title}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
