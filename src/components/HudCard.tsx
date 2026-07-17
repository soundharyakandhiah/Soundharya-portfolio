import { ReactNode } from "react";
import { motion } from "framer-motion";

interface HudCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function HudCard({ children, className = "", delay = 0 }: HudCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={`hud-panel p-6 ${className}`}
    >
      <div className="hud-corner-tl" />
      <div className="hud-corner-tr" />
      <div className="hud-corner-bl" />
      <div className="hud-corner-br" />
      <div className="relative z-10">{children}</div>
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}

export function HudSectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="h-px bg-primary/40 flex-1" />
      <h2 className="text-2xl font-mono text-primary font-bold uppercase tracking-widest glow-text">
        {children}
      </h2>
      <div className="h-px bg-primary/40 flex-1" />
    </div>
  );
}
