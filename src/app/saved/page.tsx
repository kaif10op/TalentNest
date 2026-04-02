"use client";

import { useSavedJobs } from "@/store/useSavedJobs";
import JobCard from "@/components/JobCard";
import { BookmarkMinus, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function SavedJobsPage() {
  const { savedJobs } = useSavedJobs();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Saved Jobs</h1>
          <p className="text-muted-foreground">You have bookmarked {savedJobs.length} {savedJobs.length === 1 ? 'job' : 'jobs'}.</p>
        </div>
        {savedJobs.length > 0 && (
          <Button 
            variant="outline" 
            className="mt-4 sm:mt-0 shadow-sm"
            onClick={() => {
              const headers = ["Title", "Company", "Location", "Salary", "URL"];
              const rows = savedJobs.map(j => [
                 `"${j.title}"`, `"${j.company}"`, `"${j.location || ''}"`, `"${j.salary || ''}"`, `"${j.url}"`
              ]);
              const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].map(e => e.join(",")).join("\n");
              const link = document.createElement("a");
              link.setAttribute("href", encodeURI(csvContent));
              link.setAttribute("download", "talentnest_saved_jobs.csv");
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <Download className="w-4 h-4 mr-2" /> Export to CSV
          </Button>
        )}
      </div>

      {savedJobs.length > 0 ? (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {savedJobs.map((job) => (
             <motion.div key={job.id} variants={itemVariants} layoutId={`saved-${job.id}`}>
                <JobCard job={job} />
             </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="text-center py-24 px-4 rounded-3xl border border-dashed border-border bg-card shadow-sm">
          <BookmarkMinus className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-40" />
          <h3 className="text-2xl font-semibold text-foreground mb-3">No saved jobs yet</h3>
          <p className="text-muted-foreground max-w-sm mx-auto mb-6 text-base">
            Keep track of your favorite opportunities. Browse our listings and click the bookmark icon to save jobs here!
          </p>
          <Button size="lg" className="rounded-full px-8" asChild>
            <Link href="/jobs">Explore Jobs</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
