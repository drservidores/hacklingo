import { defineConfig } from "drizzle-kit";

// Lê DATABASE_URL do ambiente (.env, Vercel, CI...) com fallback local.
// Para aplicar o schema num banco REMOTO, basta:
//   DATABASE_URL="postgres://..." npx drizzle-kit push
const url =
  process.env.DATABASE_URL ?? "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: { url },
});
