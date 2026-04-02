import { NextRequest, NextResponse } from "next/server";
import FirecrawlApp from "@mendable/firecrawl-js";
import { extractJobData, generateEmbedding } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Initialize Firecrawl
    const firecrawlApiKey = process.env.FIRECRAWL_API_KEY!;
    if (!firecrawlApiKey) {
       return NextResponse.json({ error: "Firecrawl API Key is missing on the server." }, { status: 500 });
    }

    const app = new FirecrawlApp({ apiKey: firecrawlApiKey });

    console.log("Starting Firecrawl scrape for:", url);
    // 1. Scrape the URL
    const scrapeResult = await app.scrape(url, {
      formats: ["markdown"]
    });

    if (!scrapeResult || !scrapeResult.markdown) {
      return NextResponse.json({ error: `Failed to scrape URL or markdown output is empty.` }, { status: 500 });
    }

    // 2. Extract with Gemini
    console.log("Scraped successfully. Extracting JSON via Gemini...");
    const parsedJob = await extractJobData(scrapeResult.markdown);

    // 3. Generate Embedding (using the title, description, and skills for semantic matching)
    console.log("Structured JSON extracted. Generating embeddings...");
    const embeddingText = `${parsedJob.title}\n\n${parsedJob.description}\n\nSkills: ${parsedJob.skills.join(", ")}`;
    const embeddingArray = await generateEmbedding(embeddingText);

    // 4. Save to Supabase
    console.log("Saving job to Supabase...");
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
         // We insert the array directly, Supabase client with pgvector handles conversion
         embedding: `[${embeddingArray.join(',')}]` 
      }, { onConflict: 'url' })
      .select()
      .single();

    if (error) {
       console.error("Supabase Error:", error);
       return NextResponse.json({ error: "Failed to save job to database." }, { status: 500 });
    }

    return NextResponse.json({ success: true, job: data }, { status: 200 });
  } catch (error: any) {
    console.error("Scrape Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
