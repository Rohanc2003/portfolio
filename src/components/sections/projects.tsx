"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DevelopmentModal } from "@/components/development-modal";

const projects = [
  {
    title: "DevConnect Pro",
    description: "Developer networking platform inspired by LinkedIn and GitHub. Features developer search, infinite scrolling, bookmarking, and GitHub integration.",
    tech: ["React.js", "Tailwind CSS", "GitHub API"],
    liveUrl: "https://dev-connect-pro.vercel.app",
    githubUrl: "https://github.com/Rohanc2003",
    color: "from-blue-500/20 to-purple-500/20",
    features: ["Developer search", "Infinite scrolling", "Bookmarking", "GitHub integration"],
    deployed: true
  },
  {
    title: "VEJO – Veggies Go",
    description: "Farmer-to-customer e-commerce platform with secure authentication and role-based dashboards.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    liveUrl: "#",
    githubUrl: "https://github.com/Rohanc2003",
    color: "from-emerald-500/20 to-teal-500/20",
    features: ["JWT Authentication", "Google OAuth", "OTP Verification", "Role-based dashboards"],
    deployed: false
  },
  {
    title: "ChitChat Infinity",
    description: "Real-time chat platform with secure messaging and responsive design.",
    tech: ["MERN Stack", "Socket.io"],
    liveUrl: "#",
    githubUrl: "https://github.com/Rohanc2003",
    color: "from-orange-500/20 to-red-500/20",
    features: ["Real-time messaging", "Authentication", "Responsive design"],
    deployed: false
  }
];

export function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");

  const handleLiveDemo = (project: typeof projects[0]) => {
    if (!project.deployed) {
      setSelectedProject(project.title);
      setModalOpen(true);
    } else {
      window.open(project.liveUrl, "_blank");
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative rounded-2xl overflow-hidden glass-card border-none bg-white/5 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              {/* Project Image Placeholder */}
              <div className={`h-48 w-full bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-x-4 bottom-0 h-32 bg-white/5 backdrop-blur-sm rounded-t-xl border-t border-x border-white/10 translate-y-8 group-hover:translate-y-4 transition-transform duration-500 shadow-2xl flex items-center justify-center">
                   <span className="text-white/50 font-medium tracking-widest uppercase text-sm">{project.deployed ? "Live" : "Coming Soon"}</span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-zinc-400 text-sm mb-6 flex-1">{project.description}</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="glass" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <ul className="text-xs text-zinc-500 space-y-1 list-disc list-inside pl-3">
                    {project.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                </div>

                <div className="flex items-center gap-3 mt-auto">
                  <Button 
                    variant="glass" 
                    size="sm" 
                    className="flex-1 interactive cursor-pointer"
                    onClick={() => handleLiveDemo(project)}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button variant="glass" size="icon" className="interactive" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="View Source">
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <DevelopmentModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        projectName={selectedProject}
      />
    </section>
  );
}
