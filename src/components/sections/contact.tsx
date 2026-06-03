"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, CheckCircle2, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [copied, setCopied] = useState(false);
  
  const email = "rchougala049@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-black/20">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-white/20 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Let's connect!</h3>
              <p className="text-zinc-400">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 group">
                <div className="p-3 bg-white/10 rounded-lg text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-zinc-500 font-medium mb-1">Email</p>
                  <p className="text-zinc-200 font-medium truncate">{email}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCopy} className="text-zinc-400 hover:text-white interactive">
                  {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                </Button>
              </div>

              <a href="https://linkedin.com/in/rohanchougala" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 group hover:bg-white/10 transition-colors interactive">
                <div className="p-3 bg-[#0A66C2]/20 rounded-lg text-[#0A66C2]">
                  <LinkedinIcon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-zinc-500 font-medium mb-1">LinkedIn</p>
                  <p className="text-zinc-200 font-medium">linkedin.com/in/rohanchougala</p>
                </div>
              </a>

              <a href="https://github.com/Rohanc2003" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 group hover:bg-white/10 transition-colors interactive">
                <div className="p-3 bg-white/10 rounded-lg text-white">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-zinc-500 font-medium mb-1">GitHub</p>
                  <p className="text-zinc-200 font-medium">github.com/Rohanc2003</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <form className="space-y-4 p-8 rounded-2xl glass-card border-none bg-white/5" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>
              
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-zinc-400">Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-400">Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="john@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-400">Message</label>
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all resize-none"
                  placeholder="How can I help you?"
                />
              </div>
              
              <Button type="submit" className="w-full interactive bg-white text-black hover:bg-zinc-200 h-12 text-base mt-2 gap-2">
                <Send className="w-4 h-4" />
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
