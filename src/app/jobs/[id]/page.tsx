import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Building2, MapPin, DollarSign, Brain, ExternalLink, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";

export default async function JobDetails({ params }: { params: { id: string } }) {
  const { data: job, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !job) {
    notFound();
  }

  // Artificially split description into Requirements and About for demo purposes
  const descParagraphs = job.description.split("\n\n").filter((p: string) => p.trim().length > 0);
  const requirementsBoundary = Math.floor(descParagraphs.length / 2);
  const aboutText = descParagraphs.slice(0, requirementsBoundary).join("\n\n");
  const requirementsText = descParagraphs.slice(requirementsBoundary).join("\n\n");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
       {/* Breadcrumb */}
       <div className="text-sm text-muted-foreground mb-6 flex items-center space-x-2">
         <Link href="/jobs" className="hover:text-foreground transition-colors">Jobs</Link>
         <span>/</span>
         <span className="text-foreground">{job.company}</span>
       </div>

       {/* Header Section */}
       <div className="bg-card border border-border rounded-3xl p-8 md:p-12 mb-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 relative z-10">
             <div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground leading-tight">
                  {job.title}
                </h1>
                <div className="flex flex-wrap items-center gap-y-3 gap-x-6 text-base text-muted-foreground font-medium">
                  <span className="flex items-center">
                    <Building2 className="w-5 h-5 mr-1.5 text-primary" /> {job.company}
                  </span>
                  {job.location && (
                    <span className="flex items-center">
                      <MapPin className="w-5 h-5 mr-1.5 text-primary" /> {job.location}
                    </span>
                  )}
                  {job.salary && (
                    <span className="flex items-center text-green-600 dark:text-green-400">
                      <DollarSign className="w-5 h-5 mr-0.5" /> {job.salary}
                    </span>
                  )}
                  <span className="flex items-center">
                    <CalendarDays className="w-5 h-5 mr-1.5" /> 
                    {new Date(job.created_at).toLocaleDateString()}
                  </span>
                </div>
             </div>
             
             <Button size="lg" className="rounded-full w-full md:w-auto text-base shadow-lg" asChild>
                <a href={job.url} target="_blank" rel="noopener noreferrer">
                  Apply Now <ExternalLink className="w-4 h-4 ml-2" />
                </a>
             </Button>
          </div>
       </div>

       {/* AI Summary Highlight */}
       <div className="bg-gradient-to-br from-primary/10 via-background to-blue-500/10 border border-primary/20 rounded-2xl p-6 mb-12 shadow-inner">
          <div className="flex items-center space-x-3 mb-4">
             <div className="bg-primary/20 p-2 rounded-xl text-primary">
                <Brain className="w-6 h-6" />
             </div>
             <h3 className="text-lg font-semibold tracking-tight">AI Skills Extracted</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill: string) => (
               <Badge key={skill} variant="secondary" className="px-3 py-1.5 text-sm bg-background border-primary/20 text-primary shadow-sm hover:scale-105 transition-transform">
                 {skill}
               </Badge>
            ))}
          </div>
       </div>

       {/* Tabbed Content */}
       <Tabs defaultValue="description" className="w-full">
         <TabsList className="grid w-full grid-cols-3 mb-8 h-12 bg-muted/50 p-1 rounded-xl">
           <TabsTrigger value="description" className="rounded-lg text-base data-[state=active]:shadow-sm">Description</TabsTrigger>
           <TabsTrigger value="requirements" className="rounded-lg text-base data-[state=active]:shadow-sm">Requirements</TabsTrigger>
           <TabsTrigger value="company" className="rounded-lg text-base data-[state=active]:shadow-sm">Company Info</TabsTrigger>
         </TabsList>
         
         <div className="bg-card border border-border rounded-3xl p-8 shadow-sm">
           <TabsContent value="description" className="space-y-6 text-muted-foreground leading-relaxed outline-none">
             <h2 className="text-2xl font-semibold text-foreground mb-4">About the Role</h2>
             {aboutText.split("\n").map((line: string, i: number) => (
                <p key={i}>{line}</p>
             ))}
           </TabsContent>
           <TabsContent value="requirements" className="space-y-6 text-muted-foreground leading-relaxed outline-none">
             <h2 className="text-2xl font-semibold text-foreground mb-4">What We're Looking For</h2>
             {requirementsText.split("\n").map((line: string, i: number) => (
                <p key={i}>{line}</p>
             ))}
           </TabsContent>
           <TabsContent value="company" className="space-y-6 text-muted-foreground leading-relaxed outline-none text-center py-12">
             <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
             <h3 className="text-xl font-medium text-foreground mb-2">About {job.company}</h3>
             <p className="max-w-md mx-auto">Specific company details are traditionally scraped or provided via API enrichment directly here.</p>
           </TabsContent>
         </div>
       </Tabs>
    </div>
  );
}
