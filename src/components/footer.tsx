import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/50 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="font-bold text-xl interactive">
            Rohan Chougala
          </Link>
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com/Rohanc2003" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors interactive">
            <GithubIcon className="w-5 h-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://linkedin.com/in/rohanchougala" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors interactive">
            <LinkedinIcon className="w-5 h-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a href="mailto:rchougala049@gmail.com" className="text-zinc-400 hover:text-white transition-colors interactive">
            <Mail className="w-5 h-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
