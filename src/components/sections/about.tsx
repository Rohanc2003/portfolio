"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/animated-counter";
import { MapPin, GraduationCap, Award, Code2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const stats = [
    { label: "Years Coding", value: 3, icon: Code2 },
    { label: "Projects Built", value: 15, icon: Award },
    { label: "Technologies", value: 20, icon: GraduationCap },
    { label: "Hackathons", value: 4, icon: Award },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center md:order-last"
          >
            <div className="w-64 h-64 rounded-2xl overflow-hidden border-2 border-white/20 hover:border-white/40 transition-colors duration-500 shadow-2xl flex-shrink-0">
              <Image
                src="/photo/profilepic.jpeg"
                alt="Rohan Chougala"
                width={256}
                height={256}
                quality={90}
                className="w-64 h-64 object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-zinc-300 leading-relaxed">
              Passionate Full Stack Developer with expertise in MERN Stack development, modern frontend technologies, authentication systems, REST APIs, cloud deployment, and AI-assisted development workflows.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-5 h-5 text-white/70" />
                <span>Belagavi, Karnataka</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <GraduationCap className="w-5 h-5 text-white/70" />
                <span>B.E Computer Science and Engineering</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <Award className="w-5 h-5 text-white/70" />
                <span>CGPA: 8.4</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                >
                  <Card className="glass-card border-none bg-white/5 hover:bg-white/10 transition-colors">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-2">
                      <stat.icon className="w-8 h-8 text-zinc-400 mb-2" />
                      <h3 className="text-3xl font-bold text-white">
                        <AnimatedCounter value={stat.value} />+
                      </h3>
                      <p className="text-sm text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
