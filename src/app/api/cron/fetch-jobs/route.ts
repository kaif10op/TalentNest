import { NextRequest, NextResponse } from "next/server";
import FirecrawlApp from "@mendable/firecrawl-js";
import { extractJobData, generateEmbedding } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

const JOBS_SOURCES = [
  // A hypothetical list of links to auto-scrape daily
  "https://jobs.lever.co/vercel/6cbbfdb8-403d-4ebd-a3bb-6b1e5dc42e5d" // E.g., just an example URL
];

export async function GET(req: NextRequest) {
  try {
    // Basic authorization for cron job
    const authHeader = req.headers.get("Authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const firecrawlApiKey = process.env.FIRECRAWL_API_KEY!;
    if (!firecrawlApiKey) {
      return NextResponse.json({ error: "Firecrawl API Key is missing" }, { status: 500 });
    }

    const app = new FirecrawlApp({ apiKey: firecrawlApiKey });
    const results = [];

    // Loop through sources and scrape
    for (const url of JOBS_SOURCES) {
      try {
        console.log(`Cron scraping url: ${url}`);
        const scrapeResult = await app.scrape(url, { formats: ["markdown"] });

        if (scrapeResult && scrapeResult.markdown) {
          const parsedJob = await extractJobData(scrapeResult.markdown);
          const embeddingText = `${parsedJob.title}\n\n${parsedJob.description}\n\nSkills: ${parsedJob.skills.join(", ")}`;
          const embeddingArray = await generateEmbedding(embeddingText);

          const { data, error } = await supabase
            .from('jobs')
            .upsert({ 
               title: parsedJob.title,
               company: parsedJob.company,
               location: parsedJob.location,
               salary: parsedJob.salary,
               description: parsedJob.description,
               url: url,
               skills: parsedJob.skills,
               embedding: `[${embeddingArray.join(',')}]` 
            }, { onConflict: 'url' })
            .select()
            .single();

          if (!error) {
            results.push(data);
          } else {
             console.error("Cron Supabase Error for URL", url, ":", error);
          }
        }
      } catch (err) {
        console.error(`Error processing ${url}`, err);
      }
    }

    return NextResponse.json({ success: true, new_jobs: results.length });
  } catch (error: any) {
    console.error("Cron Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
