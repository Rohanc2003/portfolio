"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Medal, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const achievements = [
  {
    title: "HackOverflow Participant",
    icon: Trophy,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    title: "Hack Infinity Participant",
    icon: Star,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Infosys Springboard C Programming Certification",
    icon: Award,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Udemy Full Stack Web Development Bootcamp",
    icon: Medal,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  }
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="glass-card h-full border-none bg-white/5 hover:bg-white/10 transition-all duration-300">
                <CardContent className="p-8 flex flex-col items-center text-center text-balance gap-4 h-full justify-center">
                  <div className={`p-4 rounded-2xl ${achievement.bg}`}>
                    <achievement.icon className={`w-8 h-8 ${achievement.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg text-white/90 leading-tight">
                    {achievement.title}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
