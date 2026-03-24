import { useEffect, useRef } from "react";
import Hls from "hls.js";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const src = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const ctx = gsap.context(() => {
      gsap.to(marquee, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" className="relative bg-bg pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1]"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[50vh] px-4">
        <div className="w-full overflow-hidden mb-16 md:mb-24 whitespace-nowrap flex">
          <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
            {[...Array(10)].map((_, i) => (
              <span
                key={i}
                className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/10 px-4 inline-block"
              >
                DESIGN ENGINEER •
              </span>
            ))}
          </div>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-muted text-lg md:text-xl mb-8">
            Have a project in mind? I'm always open to new ideas and collaborations.
          </p>
          <motion.a
            href="mailto:rafayshakeelbachani@gmail.com"
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 group relative rounded-full text-xs sm:text-sm px-6 py-3 sm:px-8 sm:py-4 bg-bg border-2 border-stroke hover:border-transparent transition-colors duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2 text-text-primary">
              rafayshakeelbachani@gmail.com <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.a>
        </div>

        <div className="w-full max-w-[1200px] mx-auto border-t border-stroke pt-8 flex flex-col md:flex-row items-center justify-between gap-6 px-6 md:px-10 lg:px-16">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            {["Twitter", "LinkedIn", "Dribbble", "GitHub"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-muted hover:text-text-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                {social}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </div>
            <span className="text-sm text-muted">Available for projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
