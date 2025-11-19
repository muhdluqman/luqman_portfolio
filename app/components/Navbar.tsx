import React from "react";
import Link from "next/link";
import { Github, Linkedin, FileDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full fixed top-0 left-0 z-50 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
      {/* LEFT: Navigation */}
      <nav className="flex items-center gap-6 text-sm font-medium">
        <Link href="#about" className="hover:opacity-70 transition">About</Link>
        <Link href="#projects" className="hover:opacity-70 transition">Projects</Link>
        <Link href="#contact" className="hover:opacity-70 transition">Contact</Link>
      </nav>

      {/* RIGHT: Social + Resume */} 
      <div className="flex items-center gap-4">
        <Link
          href="https://github.com/muhdluqman"
          target="_blank"
          className="hover:opacity-70 transition"
        >
          <Github size={20} />
        </Link>
        <Link
          href="https://www.linkedin.com/in/muhd-luqman-891b95241/"
          target="_blank"
          className="hover:opacity-70 transition"
        >
          <Linkedin size={20} />
        </Link>
        <Link
          href="/resume.pdf"
          download
          className="hover:opacity-70 transition flex items-center gap-1 border px-3 py-1.5 rounded-xl"
        >
          <FileDown size={18} /> <span>Resume</span>
        </Link>
      </div>
    </header>
  );
}
