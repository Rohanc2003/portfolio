"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skillsData = [
  {
    category: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML5/CSS3",
      "Framer Motion",
      "REST APIs"
    ]
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Authentication",
      "API Design",
      "CORS",
      "Middleware"
    ]
  },
  {
    category: "Databases",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Database Design",
      "Query Optimization",
      "Indexing"
    ]
  },
  {
    category: "Tools & Deployment",
    skills: [
      "Git & GitHub",
      "Postman",
      "Vercel",
      "Render",
      "Docker",
      "CI/CD",
      "Linux",
      "VS Code"
    ]
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="group rounded-2xl overflow-hidden glass-card border-none bg-white/5 hover:bg-white/10 transition-all duration-500 p-8 hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold text-white mb-6">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.3, delay: skillIdx * 0.05 }}
                  >
                    <Badge 
                      variant="glass" 
                      className="text-sm py-2 px-4 bg-white/10 hover:bg-white/20 transition-colors duration-300 cursor-default border border-white/20 hover:border-white/40"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
