"use client";

import { useState, useEffect } from "react";
import { Search, Globe, Filter, Briefcase } from "lucide-react";
import { Job } from "@/lib/supabase";
import JobCard from "@/components/JobCard";
import ResumeUploader from "@/components/ResumeUploader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function JobsPage() {
  const [jobs, setJobs] = useState<(Job & { similarity?: number })[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [scrapingUrl, setScrapingUrl] = useState("");
  const [isScraping, setIsScraping] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, [query]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.jobs) {
        setJobs(data.jobs);
      }
    } catch (error) {
      console.error("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleScrape = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scrapingUrl) return;

    setIsScraping(true);
    try {
      const res = await fetch("/api/jobs/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: scrapingUrl }),
      });
      const data = await res.json();
      if (data.job) {
         setScrapingUrl("");
         setJobs(prev => [data.job, ...prev]);
         alert("Job Scraped & Parsed Successfully!");
      } else {
         alert(data.error || "Failed to scrape");
      }
    } catch (error) {
       console.error(error);
    } finally {
      setIsScraping(false);
    }
  };

  const handleMatchComplete = (data: any) => {
     if (data && data.matches) {
       setJobs(data.matches);
     }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 shrink-0 space-y-8">
        <div>
           <h3 className="font-semibold mb-3 flex items-center text-lg"><Filter className="w-4 h-4 mr-2" /> Filters</h3>
           <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Location</label>
                <select className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                  <option>All Locations</option>
                  <option>Remote</option>
                  <option>New York</option>
                  <option>San Francisco</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Job Type</label>
                <div className="flex flex-col space-y-2 text-sm">
                   <label className="flex items-center space-x-2 cursor-pointer">
                     <input type="checkbox" className="rounded border-input text-primary focus:ring-primary" />
                     <span>Full-time</span>
                   </label>
                   <label className="flex items-center space-x-2 cursor-pointer">
                     <input type="checkbox" className="rounded border-input text-primary focus:ring-primary" />
                     <span>Contract</span>
                   </label>
                   <label className="flex items-center space-x-2 cursor-pointer">
                     <input type="checkbox" className="rounded border-input text-primary focus:ring-primary" />
                     <span>Internship</span>
                   </label>
                </div>
              </div>
           </div>
        </div>

        <div className="pt-6 border-t border-border">
          <ResumeUploader onMatchComplete={handleMatchComplete} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="text" 
              placeholder="Search by title, company, or skills..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-11 rounded-lg w-full text-base"
            />
          </div>
          
          <form onSubmit={handleScrape} className="flex space-x-2 flex-1">
            <Input 
              type="url" 
              required
              placeholder="Import Job (https://...)" 
              value={scrapingUrl}
              onChange={(e) => setScrapingUrl(e.target.value)}
              className="h-11 rounded-lg w-full text-base border-primary/20 focus-visible:ring-primary/50"
            />
            <Button disabled={isScraping} type="submit" className="h-11 px-6 font-semibold">
              {isScraping ? "Parsing..." : "Add"}
            </Button>
          </form>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground pb-2 border-b border-border">
          <span>Displaying {jobs.length} jobs</span>
          <span>Sorted by Match Relevance</span>
        </div>

        {/* Job List */}
        <div className="space-y-6">
          {loading ? (
             <div className="grid grid-cols-1 gap-6">
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex flex-col bg-card p-6 rounded-2xl border border-border">
                     <div className="flex justify-between items-start mb-4">
                        <div className="w-full">
                           <Skeleton className="h-6 w-3/4 mb-4" />
                           <div className="flex space-x-4">
                              <Skeleton className="h-4 w-24" />
                              <Skeleton className="h-4 w-24" />
                           </div>
                        </div>
                     </div>
                     <Skeleton className="h-16 w-full mb-4" />
                     <div className="flex space-x-2">
                         <Skeleton className="h-6 w-16" />
                         <Skeleton className="h-6 w-16" />
                     </div>
                  </div>
                ))}
             </div>
          ) : jobs.length > 0 ? (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 gap-6"
              >
                 {jobs.map((job) => (
                    <motion.div key={job.id} variants={itemVariants} layoutId={`job-${job.id}`}>
                      <JobCard job={job} />
                    </motion.div>
                 ))}
              </motion.div>
          ) : (
              <div className="text-center py-20 px-4 rounded-2xl border border-dashed border-border bg-card">
                 <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                 <h3 className="text-xl font-semibold text-foreground mb-2">No jobs found</h3>
                 <p className="text-muted-foreground max-w-sm mx-auto">Try adding a new job URL using the Firecrawl importer above, or loosen your search criteria.</p>
              </div>
          )}
        </div>
      </main>

    </div>
  );
}
