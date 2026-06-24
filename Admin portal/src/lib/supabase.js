import { createClient } from "@supabase/supabase-js";

// Replace these with your actual Supabase project credentials!
const supabaseUrl = "https://xsevxbcjvajlgttnaruw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhzZXZ4YmNqdmFqbGd0dG5hcnV3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNTI4NjksImV4cCI6MjA5NzcyODg2OX0.w0Z8pASALYt1NMCbbNPoQ4wd0xEzVEpl6Z_I2ZBcNLs";

export const supabase = createClient(supabaseUrl, supabaseKey);
