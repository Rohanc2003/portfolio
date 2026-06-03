"use client";

import * as React from "react";
import { Command } from "cmdk";
import { Dialog, DialogContent } from "@radix-ui/react-dialog";
import { Search, Code, Terminal, User, Briefcase, Mail, Moon, Sun, ExternalLink, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[20vh]" 
      onClick={() => setOpen(false)}
    >
      <div 
        className="w-full max-w-2xl bg-zinc-950 border border-white/10 rounded-xl shadow-2xl overflow-hidden" 
        onClick={e => e.stopPropagation()}
      >
        <Command className="w-full h-full">
          <div className="flex items-center border-b border-white/10 px-4">
            <Search className="w-5 h-5 text-zinc-500 mr-2" />
            <Command.Input 
              placeholder="Type a command or search..." 
              className="flex-1 bg-transparent py-4 text-white outline-none placeholder:text-zinc-500" 
              autoFocus
            />
          </div>
          <Command.List className="max-h-[400px] overflow-y-auto p-2 text-zinc-200 scrollbar-hide">
            <Command.Empty className="p-4 text-center text-zinc-500">No results found.</Command.Empty>

            {/* Navigation Section */}
            <Command.Group heading="Navigation" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-zinc-500">
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("hero"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Zap className="mr-2 h-4 w-4" />
                <span>Home</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("about"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <User className="mr-2 h-4 w-4" />
                <span>About</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("skills"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Code className="mr-2 h-4 w-4" />
                <span>Skills</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("projects"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Briefcase className="mr-2 h-4 w-4" />
                <span>Projects</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("experience"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Terminal className="mr-2 h-4 w-4" />
                <span>Experience</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => scrollToSection("contact"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Mail className="mr-2 h-4 w-4" />
                <span>Contact</span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="my-1 h-px bg-white/10" />

            {/* External Links */}
            <Command.Group heading="External" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-zinc-500">
              <Command.Item 
                onSelect={() => runCommand(() => {
                  window.open("https://dev-connect-pro.vercel.app", "_blank");
                })}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                <span>Open DevConnect Pro</span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="my-1 h-px bg-white/10" />

            {/* Theme Section */}
            <Command.Group heading="Theme" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-zinc-500">
              <Command.Item 
                onSelect={() => runCommand(() => setTheme("light"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Sun className="mr-2 h-4 w-4" />
                <span>Light Mode</span>
              </Command.Item>
              <Command.Item 
                onSelect={() => runCommand(() => setTheme("dark"))}
                className="flex cursor-pointer items-center rounded-md px-2 py-2.5 text-sm aria-selected:bg-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                <Moon className="mr-2 h-4 w-4" />
                <span>Dark Mode</span>
              </Command.Item>
            </Command.Group>

          </Command.List>
        </Command>
      </div>
    </div>
  );
}
