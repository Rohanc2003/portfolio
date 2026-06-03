"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Command, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  const handleSmoothScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="#hero" onClick={(e) => handleSmoothScroll(e, "hero")} className="flex items-center gap-2 group interactive">
           <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 hover:border-white/40 transition-colors duration-300 flex-shrink-0">
             <Image
               src="/photo/profilepic.jpeg"
               alt="Profile"
               width={40}
               height={40}
               quality={85}
               priority
               className="w-10 h-10 object-cover"
             />
           </div>
          <span className="font-semibold text-lg hidden sm:block">Rohan</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          {navLinks.map(({ href, label }) => (
            <a 
              key={href}
              href={href} 
              onClick={(e) => handleSmoothScroll(e, href.substring(1))}
              className="hover:text-white transition-colors interactive"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 cursor-pointer hover:bg-white/10 transition-colors interactive">
            <span>Press</span>
            <kbd className="font-sans flex items-center gap-1 bg-white/10 px-1.5 py-0.5 rounded text-zinc-300">
              <Command className="w-3 h-3" /> K
            </kbd>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors interactive"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-background/95 backdrop-blur-md border-b border-white/10"
        >
          <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleSmoothScroll(e, href.substring(1))}
                className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors interactive"
              >
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
