import { NextRequest, NextResponse } from "next/server";
import { getDbAsync } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

// Stable asset name on the latest release: GitHub's /releases/latest/download/
// always serves the newest APK without needing a GitHub API call.
const APK_URL =
  "https://github.com/nizam1-11/snu-automation-mobile-releases/releases/latest/download/SNU-Automation-Mobile-latest.apk";

// Real download counter is stored in the settings key/value table; the display
// base is added by the public stats endpoint (see /api/stats/downloads).
const DOWNLOAD_COUNT_KEY = "download_count";

async function bumpDownloadCount(db: any) {
  try {
    const rows = await db
      .select()
      .from(settings)
      .where(eq(settings.key, DOWNLOAD_COUNT_KEY))
      .limit(1);
    const current = Number(rows[0]?.value ?? 0) || 0;
    const next = String(current + 1);
    const now = new Date().toISOString();
    if (rows[0]) {
      await db
        .update(settings)
        .set({ value: next, updatedAt: now })
        .where(eq(settings.key, DOWNLOAD_COUNT_KEY));
    } else {
      await db
        .insert(settings)
        .values({ key: DOWNLOAD_COUNT_KEY, value: next, updatedAt: now });
    }
  } catch (e) {
    console.error("counter failed", e);
  }
}

// GET /api/download/mobile — 302 to the always-latest signed APK.
// Counting is best-effort and never blocks the redirect.
export async function GET(request: NextRequest) {
  try {
    const db = await getDbAsync();
    if (db) await bumpDownloadCount(db);
  } catch (e) {
    console.error("counter init failed", e);
  }
  const response = NextResponse.redirect(new URL(APK_URL, request.url), 302);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
