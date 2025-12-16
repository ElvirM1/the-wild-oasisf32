import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://lwwnchmjdkliniseatbw.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx3d25jaG1qZGtsaW5pc2VhdGJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxODU4NjMsImV4cCI6MjA4MDc2MTg2M30.jkvyczCdSZg0Tylg-2IuEOJMtfeX4SIXmPt1guH37Pg";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
