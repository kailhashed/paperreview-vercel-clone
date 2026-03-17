import fs from "node:fs/promises";
import path from "node:path";
import { kv } from "@vercel/kv";
import type { ReviewRecord } from "@/lib/types";

const KV_PREFIX = "paperreview:review:";
const KV_LIST_KEY = "paperreview:reviews:index"; // array of tokens, newest first

function hasKvEnv() {
  // @vercel/kv reads various envs; we just need any to exist to try KV.
  // If KV isn't configured, kv calls will throw and we'll fallback.
  return (
    Boolean(process.env.KV_REST_API_URL) ||
    Boolean(process.env.UPSTASH_REDIS_REST_URL)
  );
}

function dataDir() {
  return path.join(process.cwd(), ".localdata");
}

async function ensureLocalDir() {
  await fs.mkdir(dataDir(), { recursive: true });
}

function localPathForToken(token: string) {
  return path.join(dataDir(), `${token}.json`);
}

export async function putReview(record: ReviewRecord) {
  const now = new Date().toISOString();
  const next: ReviewRecord = {
    ...record,
    updatedAt: now,
    createdAt: record.createdAt ?? now,
  };

  if (hasKvEnv()) {
    try {
      await kv.set(KV_PREFIX + next.token, next);
      await kv.lpush(KV_LIST_KEY, next.token);
      await kv.ltrim(KV_LIST_KEY, 0, 49);
      return next;
    } catch {
      // fall through to local
    }
  }

  await ensureLocalDir();
  await fs.writeFile(localPathForToken(next.token), JSON.stringify(next, null, 2), "utf8");
  return next;
}

export async function getReview(token: string): Promise<ReviewRecord | null> {
  if (hasKvEnv()) {
    try {
      const v = await kv.get<ReviewRecord>(KV_PREFIX + token);
      return v ?? null;
    } catch {
      // fall through to local
    }
  }

  try {
    const raw = await fs.readFile(localPathForToken(token), "utf8");
    return JSON.parse(raw) as ReviewRecord;
  } catch {
    return null;
  }
}

export async function listRecentReviews(limit = 10): Promise<ReviewRecord[]> {
  const tokens: string[] = [];

  if (hasKvEnv()) {
    try {
      const t = await kv.lrange<string>(KV_LIST_KEY, 0, Math.max(0, limit - 1));
      tokens.push(...(t ?? []));
    } catch {
      // fall through
    }
  }

  if (tokens.length > 0) {
    const recs = await Promise.all(tokens.map((t) => getReview(t)));
    return recs.filter(Boolean) as ReviewRecord[];
  }

  // local fallback: read directory and sort by mtime desc
  try {
    await ensureLocalDir();
    const entries = await fs.readdir(dataDir(), { withFileTypes: true });
    const files = entries
      .filter((e) => e.isFile() && e.name.endsWith(".json"))
      .map((e) => e.name);

    const stats = await Promise.all(
      files.map(async (f) => {
        const p = path.join(dataDir(), f);
        const s = await fs.stat(p);
        return { p, mtimeMs: s.mtimeMs };
      }),
    );

    stats.sort((a, b) => b.mtimeMs - a.mtimeMs);
    const top = stats.slice(0, limit);
    const recs = await Promise.all(
      top.map(async ({ p }) => JSON.parse(await fs.readFile(p, "utf8")) as ReviewRecord),
    );
    return recs;
  } catch {
    return [];
  }
}

