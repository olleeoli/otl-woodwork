import { createHash } from "node:crypto";
import { z } from "zod";
import { sendQuestionEmail } from "@/lib/email";
import { getRedis } from "@/lib/redis";

/**
 * "Ask a question" widget: validation, spam limits, and delivery to Slack.
 *
 * SLACK_WEBHOOK_URL is a Slack incoming webhook. Anyone holding it can post to
 * the channel, so it stays server-side and is never logged. When it's missing,
 * or Slack is down, the question goes to site.email instead.
 */
export const Question = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.email().max(200),
  message: z.string().trim().min(5).max(2000),
  /** Where the visitor was. Path only, so it can't smuggle in another site. */
  path: z.string().max(200).regex(/^\/(?!\/)[\w\-/%.]*$/).catch("/"),
});
export type Question = z.infer<typeof Question>;

const PER_VISITOR_PER_HOUR = 5;
const TOTAL_PER_HOUR = 60;
const HOUR_SEC = 60 * 60;

/** Fails open: a storage hiccup should never cost a real customer question. */
export async function isRateLimited(ip: string | null): Promise<boolean> {
  const redis = getRedis();
  if (!redis) return false;

  const hour = Math.floor(Date.now() / (HOUR_SEC * 1000));
  const bump = async (key: string) => {
    const n = await redis.incr(key);
    if (n === 1) await redis.expire(key, HOUR_SEC);
    return n;
  };

  try {
    if (ip) {
      // Salted with the hour, and gone within one, so it isn't a visitor log
      const who = createHash("sha256").update(`${hour}:${ip}`).digest("hex").slice(0, 24);
      if ((await bump(`ask:ip:${who}`)) > PER_VISITOR_PER_HOUR) return true;
    }
    return (await bump(`ask:all:${hour}`)) > TOTAL_PER_HOUR;
  } catch (err) {
    console.error("[ask] rate limit check failed", err);
    return false;
  }
}

/** Slack treats these three as markup; escaping them also blocks @channel pings. */
function escapeSlack(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendToSlack(q: Question): Promise<boolean> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return false;

  const page = `https://otlwood.com${q.path}`;
  const reply = `mailto:${encodeURIComponent(q.email)}?subject=${encodeURIComponent("Your question for OTL Woodwork")}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify({
        // Shown in the phone notification
        text: `New question from ${escapeSlack(q.name)}: ${escapeSlack(q.message.slice(0, 140))}`,
        unfurl_links: false,
        blocks: [
          { type: "header", text: { type: "plain_text", text: "New question from the website" } },
          // plain_text: a visitor's words are never read as links or mentions
          { type: "section", text: { type: "plain_text", text: q.message, emoji: false } },
          {
            type: "section",
            fields: [
              { type: "plain_text", text: `Name\n${q.name}`, emoji: false },
              { type: "plain_text", text: `Email\n${q.email}`, emoji: false },
            ],
          },
          {
            type: "context",
            elements: [
              { type: "mrkdwn", text: `<${reply}|Reply by email>  ·  Sent from <${page}|${escapeSlack(q.path)}>` },
            ],
          },
        ],
      }),
    });
    // Status only — Slack's error text is safe, but the URL never is
    if (!res.ok) console.error("[ask] Slack rejected the message", res.status);
    return res.ok;
  } catch (err) {
    console.error("[ask] Slack unreachable", err instanceof Error ? err.name : "error");
    return false;
  }
}

/** True once the question has reached Oliver, by Slack or by email. */
export async function deliverQuestion(q: Question): Promise<boolean> {
  return (await sendToSlack(q)) || (await sendQuestionEmail(q));
}
