import dotenv from "dotenv";
import { object, z } from "zod";

dotenv.config();

const EnvSchema = z.object(
    {
        OPENAI_API_KEY: z.string().min(1),
        GOOGLE_API_KEY: z.string().min(1),
        GROQ_API_KEY: z.string().min(1),
        PORT: z.coerce.number().default(5000),
        PROVIDER: z.enum(["gemini", "openai", "groq"]),
        MODEL_PROVIDER: z.enum(["gemini", "openai", "groq"]),
        TAVILY_API_KEY: z.string().min(1),
        SEARCH_PROVIDER: z.enum(["tavily"]),
        ALLOWED_ORIGIN: z.string().min(1),
        OPENAI_MODEL: z.string().default("gpt-4o-mini"),
        GEMINI_MODEL: z.string().default("gemini-3.1-flash-lite"),
        GROQ_MODEL: z.string().default("llama-3.1-8b-instant"),
        RAG_MODEL_PROVIDER: z.enum(["gemini", "openai", "groq"]),
    }
)

const parsed = EnvSchema.safeParse(process.env)

if (!parsed.success) {
    throw new Error(`Invalid environment variables:\n${JSON.stringify(parsed.error.flatten().fieldErrors, null, 2)}`);
}

const raw = parsed.data;

export const env = Object.freeze({
    OPENAI_API_KEY: raw.OPENAI_API_KEY,
    GOOGLE_API_KEY: raw.GOOGLE_API_KEY,
    GROQ_API_KEY: raw.GROQ_API_KEY,
    PORT: raw.PORT,
    PROVIDER: raw.PROVIDER,
    MODEL_PROVIDER: raw.MODEL_PROVIDER,
    TAVILY_API_KEY: raw.TAVILY_API_KEY,
    SEARCH_PROVIDER: raw.SEARCH_PROVIDER,
    ALLOWED_ORIGIN: raw.ALLOWED_ORIGIN,
    OPENAI_MODEL: raw.OPENAI_MODEL,
    GEMINI_MODEL: raw.GEMINI_MODEL,
    GROQ_MODEL: raw.GROQ_MODEL,
    RAG_MODEL_PROVIDER: raw.RAG_MODEL_PROVIDER,
})