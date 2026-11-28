import { buildLlmsTxt } from "@/lib/seo";

/**
 * /llms.txt — resumen en Markdown para motores generativos (ChatGPT, Claude,
 * Perplexity, Gemini). Se genera desde src/lib/seo.ts para que nunca diga
 * algo distinto de lo que dice el sitio.
 */
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
