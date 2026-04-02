import Link from "next/link";
import { Sparkles, Globe, MessageSquare, Terminal, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-black/5 dark:border-white/5 bg-slate-50 dark:bg-[#070707] transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col items-start px-2">
            <Link href="/" className="flex items-center space-x-2 group mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                TalentNest
              </span>
            </Link>
            <p className="text-slate-500 dark:text-zinc-400 font-medium leading-relaxed max-w-sm mb-8">
              The bleeding-edge contextual intelligence engine. Stop applying to jobs in the dark—let our dense vector algorithms find your exact algorithmic match.
            </p>
            <div className="flex space-x-5">
              {[Globe, Terminal, MessageSquare, Mail].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-wider uppercase text-xs mb-2">Platform</h4>
            {["AI Matching Engine", "Resume Parsing", "Live Job Boards", "Vector Search API"].map((link) => (
              <Link key={link} href="#" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">
                {link}
              </Link>
            ))}
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-wider uppercase text-xs mb-2">Company</h4>
            {["About Us", "Careers", "Blog", "Contact Sales"].map((link) => (
              <Link key={link} href="#" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">
                {link}
              </Link>
            ))}
          </div>

          <div className="flex flex-col space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-wider uppercase text-xs mb-2">Legal</h4>
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map((link) => (
              <Link key={link} href="#" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">
                {link}
              </Link>
            ))}
          </div>

        </div>

        {/* Bottom Massive Typography & Copyright */}
        <div className="flex flex-col border-t border-black/5 dark:border-white/5 pt-12">
          {/* Huge Brand Typography */}
          <div className="w-full flex justify-center items-center py-6 opacity-5 dark:opacity-10 select-none pointer-events-none mb-4">
             <h2 className="text-[15vw] md:text-[12vw] font-black tracking-tighter leading-none text-slate-900 dark:text-white whitespace-nowrap">
               TALENT <span className="text-transparent [-webkit-text-stroke:2px_#0f172a] dark:[-webkit-text-stroke:2px_#ffffff]">NEST</span>
             </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-zinc-500 font-medium mt-4">
            <p>© {currentYear} TalentNest Inc. All algorithmic rights reserved.</p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span>Systems Operational</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
