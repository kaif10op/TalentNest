"use client";

import Link from "next/link";
import { Building2, MapPin, DollarSign, Bookmark, ExternalLink } from "lucide-react";
import { Job } from "@/lib/supabase";
import { useSavedJobs } from "@/store/useSavedJobs";
import { toast } from "sonner";
import { Badge } from "./ui/badge";

interface Props {
  job: Job & { similarity?: number };
}

export default function JobCard({ job }: Props) {
  const { savedJobs, addJob, removeJob, isSaved } = useSavedJobs();
  const saved = isSaved(job.id);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saved) {
      removeJob(job.id);
      toast.success("Job removed from saved list");
    } else {
      addJob(job);
      toast.success("Job saved successfully!");
    }
  };

  return (
    <Link 
      href={`/jobs/${job.id}`}
      className="flex flex-col bg-card p-6 rounded-2xl border border-border shadow-sm hover:border-primary/50 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 ease-out"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight mb-1 group-hover:text-primary transition-colors">{job.title}</h2>
          <div className="flex items-center text-muted-foreground mb-4 space-x-4 text-sm font-medium">
            <span className="flex items-center">
              <Building2 className="w-4 h-4 mr-1 text-primary" /> {job.company}
            </span>
            {job.location && (
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-primary" /> {job.location}
              </span>
            )}
            {job.salary && (
              <span className="flex items-center">
                <DollarSign className="w-4 h-4 mr-0 text-green-500" /> {job.salary}
              </span>
            )}
          </div>
        </div>
        <button 
          onClick={toggleSave}
          className={`p-2.5 rounded-full transition-colors ${saved ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'}`}
        >
          <Bookmark className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-3 mb-6 leading-relaxed">
        {job.description}
      </p>

      {job.skills && job.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {job.skills.slice(0, 4).map((skill: string) => (
             <Badge key={skill} variant="secondary" className="font-medium text-xs">
               {skill}
             </Badge>
          ))}
          {job.skills.length > 4 && (
            <Badge variant="outline" className="text-muted-foreground text-xs border-dashed">
              +{job.skills.length - 4}
            </Badge>
          )}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between pt-5 border-t border-border">
         {job.similarity && (
            <div className="flex space-x-2 items-center">
                <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full transition-all duration-1000" style={{ width: `${Math.max(0, Math.min(100, Math.round(job.similarity * 100))) }%` }} />
                </div>
                <span className="text-sm font-bold text-green-600 dark:text-green-400">
                  {Math.max(0, Math.min(100, Math.round(job.similarity * 100)))}% Match
                </span>
            </div>
         )}
        <span 
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(job.url, '_blank')}}
          className="ml-auto inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          Apply Now <ExternalLink className="w-4 h-4 ml-1" />
        </span>
      </div>
    </Link>
  );
}
