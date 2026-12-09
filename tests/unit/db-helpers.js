import { PGlite } from "@electric-sql/pglite";
import { readFileSync, readdirSync } from "node:fs";

const sqlFiles = (dir) =>
  readdirSync(dir)
    .filter((file) => file.endsWith(".sql"))
    .sort()
    .map((file) => readFileSync(`${dir}/${file}`, "utf8"));

// A fresh in-memory Postgres with every migration applied, and optionally the seeds.
export async function createDb({ seed = false } = {}) {
  const db = new PGlite();
  for (const sql of sqlFiles("db/migrations")) await db.exec(sql);
  if (seed) for (const sql of sqlFiles("db/seed")) await db.exec(sql);
  return db;
}
