import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/db/schema";

const client = postgres(process.env.DATABASE_URL ?? "postgresql://opai:opai@localhost:5432/setda_badung");
export const db = drizzle(client, { schema });
