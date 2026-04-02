import { NextRequest, NextResponse } from "next/server";
// @ts-ignore
const pdfParse = require("pdf-parse");
import { processResume, generateEmbedding } from "@/lib/gemini";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Read the PDF
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Parse the PDF
    const pdfData = await pdfParse(buffer);
    const text = pdfData.text;

    if (!text || text.trim() === '') {
        return NextResponse.json({ error: "Could not extract text from the PDF" }, { status: 400 });
    }

    console.log("PDF Parsed successfully. Processing with Gemini...");
    
    // Process Resume text
    const { summary, skills } = await processResume(text);

    console.log("Resume summarized. Generating Semantic Embeddings...");
    
    // Generate Embeddings using summary and skills
    const embeddingText = `Summary: ${summary}\n\nSkills: ${skills.join(', ')}`;
    const embeddingArray = await generateEmbedding(embeddingText);

    console.log("Matching Jobs using Supabase pgvector...");
    
    // Match jobs via Supabase RPC function (set match threshold and count)
    const { data: matchedJobs, error } = await supabase.rpc('match_jobs', {
      query_embedding: `[${embeddingArray.join(',')}]`,
      match_threshold: 0.60, // Minimum cosine similarity
      match_count: 10 // Max jobs to return
    });

    if (error) {
       console.error("Match Jobs Error:", error);
       return NextResponse.json({ error: "Failed to match jobs." }, { status: 500 });
    }

    return NextResponse.json({ 
        success: true, 
        profile: { summary, skills },
        matches: matchedJobs
    }, { status: 200 });

  } catch (error: any) {
    console.error("Resume Upload Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
