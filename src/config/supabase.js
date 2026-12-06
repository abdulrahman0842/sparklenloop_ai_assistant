import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { getRequiredEnv } from "./env.js";

dotenv.config();

const SUPABASE_URL = getRequiredEnv("SUPABASE_URL");
const SUPABASE_SECRET_KEY = getRequiredEnv("SUPABASE_SECRET_KEY");

export const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY);
