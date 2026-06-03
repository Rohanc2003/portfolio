"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Briefcase, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dynamically import Three.js components for better performance
const Canvas = dynamic(() => import("@react-three/fiber").then(m => m.Canvas), { ssr: false });
const FloatingShapes = dynamic(() => Promise.resolve(() => null), { ssr: false });

// Lightweight floating effect using pure CSS/Framer Motion
function LightweightBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
      
      {/* Floating gradient orbs */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
      />
    </div>
  );
}

export function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const headline = "Full Stack Developer Building Modern Web Experiences";
  const headlineWords = headline.split(" ");

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const handleSmoothScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Lightweight Background */}
      <LightweightBackground />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Profile Picture */}
          <motion.div
            variants={itemVariants}
            className="mb-8 inline-block"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/20 hover:border-white/40 transition-colors duration-500 shadow-2xl flex-shrink-0">
              <Image
                src="/photo/profilepic.jpeg"
                alt="Rohan Chougala"
                width={160}
                height={160}
                quality={90}
                priority
                className="w-32 h-32 md:w-40 md:h-40 object-cover"
              />
            </div>
          </motion.div>

          {/* Headline */}
          <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 mb-6">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={idx}
                variants={itemVariants}
                className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gradient"
              >
                {word}
              </motion.span>
            ))}
          </div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Computer Science Engineer specializing in MERN Stack, scalable web applications, AI-assisted development, and modern cloud deployment.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full interactive" asChild>
              <a href="#projects" onClick={(e) => handleSmoothScroll(e, "projects")}>
                <Briefcase className="mr-2 h-4 w-4" />
                View Projects
              </a>
            </Button>
            <Button size="lg" variant="glass" className="rounded-full interactive" asChild>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, "contact")}>
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator - Disabled on mobile for performance */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-zinc-400" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
