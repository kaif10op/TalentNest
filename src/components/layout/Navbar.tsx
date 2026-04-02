"use client";

import React, { useState, useEffect } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Search, Bookmark, User, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSavedJobs } from "@/store/useSavedJobs";
import { motion, useScroll } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { savedJobs } = useSavedJobs();
  const { scrollYProgress } = useScroll();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const links = [
    { href: "/jobs", label: "Jobs", icon: Search },
    { href: "/saved", label: "Saved", icon: Bookmark, badge: savedJobs.length },
    { href: "#", label: "Profile", icon: User },
  ];

  return (
    <>
      <motion.div 
         className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]" 
         style={{ scaleX: scrollYProgress }} 
      />
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">TalentNest</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary relative ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.label}</span>
                {link.badge !== undefined && link.badge > 0 && (
                   <span className="absolute -top-2 -right-3 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-bold text-primary-foreground bg-primary rounded-full">
                     {link.badge}
                   </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full text-muted-foreground hover:bg-muted transition-colors w-8 h-8 flex items-center justify-center"
          >
            {mounted ? (
              theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />
            ) : (
              <div className="w-4 h-4" />
            )}
          </button>
          <button className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 text-primary-foreground bg-primary shadow hover:bg-primary/90 h-9 px-4 py-2">
            Sign In
          </button>
        </div>
      </div>
      </header>
    </>
  );
}
