"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full mx-auto"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-6 md:ml-0 md:pl-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="relative md:pl-12 pl-8 pb-12"
          >
            {/* Timeline Dot */}
            <div className="absolute left-[-5px] md:left-[-6px] top-1 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
            
            <div className="glass-card p-8 rounded-2xl border-none bg-white/5 hover:bg-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-zinc-400" />
                    Full Stack Development Intern
                  </h3>
                  <p className="text-lg text-zinc-400 font-medium">QSpiders, Hebbal</p>
                </div>
                <Badge variant="glass" className="w-fit flex items-center gap-1.5 py-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Recent
                </Badge>
              </div>

              <div className="mb-6 space-y-2">
                <p className="text-zinc-300">
                  Contributed to the development of scalable web applications using the MERN stack. 
                  Focused on building robust backend services and responsive frontend interfaces.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Key Highlights</h4>
                <div className="flex flex-wrap gap-2">
                  {["React.js", "Node.js", "Express.js", "REST APIs", "Authentication", "GitHub workflow"].map((tech) => (
                    <Badge key={tech} variant="outline" className="border-white/10 text-zinc-300 bg-white/5">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
