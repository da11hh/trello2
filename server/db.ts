import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../shared/schema.js";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}

// Configure Neon with SSL options for development
const sql = neon(process.env.DATABASE_URL, {
  // For development, disable SSL verification to avoid certificate issues
  fetchOptions: {
    cache: 'no-store',
  },
});

// Create the database instance
export const db = drizzle(sql, { schema });

// Export schema for convenience
export { schema };