import "dotenv/config";

import z from "zod/v4";

const EnvSchema = z.object({
  PORT: z.coerce.number().default(8081),
  DATABASE_URL: z.string().min(1),
  BETTER_AUTH_SECRET: z.string().min(1),
  API_BASE_URL: z.url().default("http://localhost:8081"),
  WEB_APP_BASE_URL: z.url().default("http://localhost:3000"),
  GOOGLE_CLIENT_ID: z.string().default(""),
  GOOGLE_CLIENT_SECRET: z.string().default(""),
  OPENAI_API_KEY: z.string().default(""),
});

export const env = EnvSchema.parse(process.env);
