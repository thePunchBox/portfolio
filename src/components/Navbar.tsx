import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={cn(
          "inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300",
          scrolled ? "shadow-md shadow-black/10" : ""
        )}
      >
        <div className="group relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110">
          <div className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift group-hover:[animation-direction:reverse]" />
          <div className="absolute inset-[1px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary">RS</span>
          </div>
        </div>

        <div className="w-px h-5 bg-stroke mx-1 hidden md:block" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          {["Home", "Work", "Resume"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-[11px] sm:text-sm rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 text-muted hover:text-text-primary hover:bg-stroke/50 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="w-px h-5 bg-stroke mx-1" />

        <button
          onClick={() => scrollToSection("contact")}
          className="group relative text-[11px] sm:text-sm rounded-full text-muted hover:text-text-primary transition-all duration-300 hover:scale-105 overflow-hidden p-[1px]"
        >
          <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative z-10 bg-surface rounded-full backdrop-blur-md px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1">
            Say hi <ArrowUpRight className="w-3 h-3" />
          </div>
        </button>
      </div>
    </nav>
  );
}
