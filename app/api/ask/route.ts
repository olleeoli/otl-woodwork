import { NextResponse } from "next/server";
import { clientIp, issuePaths, jsonError, readJson } from "@/lib/otl-intake/http";
import { Question, deliverQuestion, isRateLimited } from "@/lib/questions";
import { site } from "@/site.config";

export const dynamic = "force-dynamic";

const sent = () => NextResponse.json({ ok: true }, { headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  const body = await readJson(req);
  if (body === null || typeof body !== "object") return jsonError(400, "Invalid request.");

  // "website" is hidden from people, so only bots fill it in. Answer as if it
  // worked, so they don't learn to skip it.
  if ((body as Record<string, unknown>).website) return sent();

  const parsed = Question.safeParse(body);
  if (!parsed.success) {
    return jsonError(422, "Please check the highlighted fields.", { fields: issuePaths(parsed.error) });
  }

  if (await isRateLimited(clientIp(req))) {
    return jsonError(429, `That's a lot of questions at once. Please email me at ${site.email} instead.`);
  }

  if (!(await deliverQuestion(parsed.data))) {
    return jsonError(502, `Your question didn't go through. Please email me at ${site.email} instead.`);
  }
  return sent();
}
