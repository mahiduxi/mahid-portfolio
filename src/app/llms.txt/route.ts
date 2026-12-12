import { llmsTxt } from "@/lib/llms";
import { isLive } from "@/lib/site";

/** /llms.txt — markdown for AI tools. Not published until launch (PLAN.md 7.1). */
export function GET() {
  if (!isLive) return new Response("Not found", { status: 404 });
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
