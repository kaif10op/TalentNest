import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
const embeddingModel = genAI.getGenerativeModel({ model: 'text-embedding-004' });

export type ParsedJob = {
  title: string;
  company: string;
  location: string | null;
  salary: string | null;
  description: string;
  skills: string[];
};

/**
 * Extracts structured JSON from scraped Markdown using Gemini.
 */
export async function extractJobData(markdown: string): Promise<ParsedJob> {
  const prompt = `
  You are an expert recruiter and data extraction bot.
  Read the following scraped job description (in markdown format) and extract the key information into a strict JSON format.

  If a field like salary or location is missing, use null for the value.
  Make sure 'skills' is an array of strings (e.g., ["React", "TypeScript", "Communication"]).
  'description' should be a clean, 2-3 paragraph summary of the job role and requirements, not the entire raw text.

  Respond ONLY with valid JSON. Do not use code blocks around the JSON.
  
  Format:
  {
    "title": "string",
    "company": "string",
    "location": "string | null",
    "salary": "string | null",
    "description": "string",
    "skills": ["string"]
  }

  Job Description Markdown:
  ${markdown.substring(0, 15000)} // Truncate to avoid extreme token limits, though 1.5-flash can handle it
  `;

  const result = await model.generateContent(prompt);
  let text = result.response.text();
  
  // Clean up potential markdown blocks from Gemini's output
  text = text.replace(/```json/g, '').replace(/```/g, '').trim();

  return JSON.parse(text) as ParsedJob;
}

/**
 * Generates an embedding array for search/matching.
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  const result = await embeddingModel.embedContent(text);
  return result.embedding.values;
}

/**
 * Extracts skills and experience from a resume text.
 */
export async function processResume(resumeText: string): Promise<{ summary: string; skills: string[] }> {
    const prompt = `
    You are an expert technical recruiter analyzing a candidate's resume.
    Extract the core skills and a brief 2-sentence summary of the candidate's experience.
    
    Respond ONLY with valid JSON. Do not use code blocks.
    Format:
    {
      "summary": "string",
      "skills": ["string"]
    }

    Resume Text:
    ${resumeText.substring(0, 15000)}
    `;
  
    const result = await model.generateContent(prompt);
    let text = result.response.text();
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
  
    return JSON.parse(text);
}
