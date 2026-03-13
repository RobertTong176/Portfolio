"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";
import type { IconType } from "react-icons";

interface FloatingIcon {
  icon: IconType;
  color: string;
  label: string;
  x: string;
  y: string;
  delay: number;
  duration: number;
}

const icons: FloatingIcon[] = [
  {
    icon: SiReact,
    color: "#61DAFB",
    label: "React",
    x: "8%",
    y: "18%",
    delay: 0,
    duration: 6,
  },
  {
    icon: SiNextdotjs,
    color: "#ffffff",
    label: "Next.js",
    x: "85%",
    y: "15%",
    delay: 1,
    duration: 7,
  },
  {
    icon: SiTypescript,
    color: "#3178C6",
    label: "TypeScript",
    x: "12%",
    y: "72%",
    delay: 0.5,
    duration: 5,
  },
  {
    icon: SiTailwindcss,
    color: "#06B6D4",
    label: "Tailwind",
    x: "88%",
    y: "68%",
    delay: 1.5,
    duration: 6.5,
  },
  {
    icon: SiNodedotjs,
    color: "#339933",
    label: "Node.js",
    x: "75%",
    y: "42%",
    delay: 0.8,
    duration: 5.5,
  },
];

export default function FloatingTechIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      {icons.map((item) => (
        <motion.div
          key={item.label}
          className="absolute pointer-events-auto"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: item.delay + 0.5 }}
        >
          <motion.div
            animate={{
              y: [0, -12, 0, 8, 0],
              rotateY: [0, 15, 0, -15, 0],
              rotateX: [0, -8, 0, 8, 0],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.4 }}
            className="relative group cursor-pointer"
            style={{ perspective: "400px" }}
          >
            {/* Glow effect */}
            <div
              className="absolute inset-0 rounded-full blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-300"
              style={{ backgroundColor: item.color }}
            />

            {/* Icon container */}
            <div className="relative p-3 sm:p-4 bg-dark/60 backdrop-blur-sm rounded-xl border border-gray-800/50 group-hover:border-primary/50 transition-colors shadow-lg">
              <item.icon
                size={28}
                style={{ color: item.color }}
                className="drop-shadow-lg"
              />
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
