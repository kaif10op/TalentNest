import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    // Note: You can add more complex filtering for salaries, locations here.
    
    // For a simple text search, Supabase has full text search (if configured)
    // or we can just use `ilike` for simple demo.
    let dbQuery = supabase.from('jobs').select('*');
    
    if (query) {
      dbQuery = dbQuery.or(`title.ilike.%${query}%,company.ilike.%${query}%,location.ilike.%${query}%,description.ilike.%${query}%`);
    }
    
    const { data: jobs, error } = await dbQuery.order('created_at', { ascending: false });
    
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ jobs }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
