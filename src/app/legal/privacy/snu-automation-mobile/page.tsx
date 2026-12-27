import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type PolicySection = {
  heading: string;
  paragraphs: string[];
  bullets: string[];
};

type ProductPolicy = {
  name: string;
  summary: string;
  sections: PolicySection[];
};

const policy: ProductPolicy = {
  name: "SNU Automation Mobile",
  summary:
    "A phone-only Android app for saving videos, quick edits and Facebook Page posting. Everything runs on your phone — no PC, no VPS, no central account.",
  sections: [
    {
      heading: "What this app does",
      paragraphs: [
        "SNU Automation Mobile is an Android 10+ app (package com.snuautomation.app, version 1.0.7). It bundles yt-dlp, ffmpeg, python and qjs on the device so you can paste a video, channel or playlist link, preview real titles and thumbnails, choose the exact videos you want, and download them in bulk.",
        "It also provides Quick Edit, Facebook Page scheduling with per-Page daily limits and spacing, caption templates, workflows that keep running with the app closed, a voice assistant, themes, and battery and cleanup controls. There is no PC and no VPS involved.",
      ],
      bullets: [],
    },
    {
      heading: "Data on your phone",
      paragraphs: [
        "Your videos, edits and workflow data stay on your phone. We do not receive them.",
        "Saved videos are written to your phone's own storage under Movies/SNU Automation, with an own folder per channel. Quick Edit — mirror, rotate/flip, crop, speed, trim start/end and FPS — runs on the phone before posting, and the original file is kept.",
        "There is no central store for your downloads, edits or app projects. The app works on your own phone and internet connection.",
      ],
      bullets: [],
    },
    {
      heading: "Links, media and services you connect",
      paragraphs: [
        "The app reaches out only to the sources and destinations you choose. It fetches metadata and media from YouTube, TikTok and Google Drive when you paste a link, and publishes to Facebook Pages using the sign-in or token you provide.",
        "These services act under their own terms; we do not receive copies of the videos you fetch or edit.",
      ],
      bullets: [
        "Facebook Pages: you sign in or paste a token. Per-Page daily limits, spacing, queue status and error messages are managed around the Pages you authorize. AI content labels use Meta's v27 composite post ID, with the real outcome shown in Queue.",
        "Caption templates 1–5, including exact filename minus extension, spintax and title/date variables, are handled on the phone.",
        "Voice assistant, light/dark/phone themes and battery and cleanup controls run on the device.",
      ],
    },
    {
      heading: "Accounts and licence",
      paragraphs: [
        "There is no central account to sign in to for the app. Activation uses an Ed25519 signed Mobile licence key bound to your phone. PC licence keys are rejected on phones.",
        "Mobile keys are issued by Nizam Support on WhatsApp at +92 332 9163815. Activation checks the key on your device; no account profile is hosted by us for the app.",
      ],
      bullets: [],
    },
    {
      heading: "In-app updates",
      paragraphs: [
        "The app checks GitHub releases from inside the app for new versions. Before installing, it verifies the SHA-256 hash and the signing certificate of the APK.",
        "Updates install in place and keep your activation and local data intact.",
      ],
      bullets: [],
    },
    {
      heading: "What the website records",
      paragraphs: [
        "The site's Download for Phone link (/api/download/mobile) increments an aggregated download count and redirects to the latest signed APK on GitHub. No name or contact details are attached to the download.",
        "Cloudflare hosts and protects the site and sees network information such as your IP address. If you use the site's contact form or AI chat widget, those messages are handled under Website Privacy on /legal/privacy: contact form messages are stored in D1 and emailed via Resend, and chat messages are sent to Google Gemini. Using the app does not require you to use either.",
      ],
      bullets: [],
    },
    {
      heading: "Your choices and changes",
      paragraphs: [
        "You choose which links to fetch, which videos to keep, whether to connect Facebook Pages, and which workflows to run. You can revoke the app's Facebook access from your Meta account settings at any time. Uninstalling the app and deleting the Movies/SNU Automation folder removes your local videos, edits and workflow data from the phone. Stopping use requires no account closure.",
        "If this app's data practices change, this policy will be updated on the site with a new date.",
      ],
      bullets: [],
    },
  ],
};

/* ── Page ─────────────────────────────────────────────────────────────── */

export default function SnuAutomationMobilePrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/legal/privacy"
        className="group inline-flex items-center gap-2 text-sm font-medium text-accent-electric transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-electric focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base"
      >
        <ArrowLeft
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
        />
        All privacy policies
      </Link>

      <header className="mt-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent-electric">
          PRODUCT PRIVACY
        </p>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {policy.name} Privacy Policy
        </h1>
        <p className="mt-5 text-base leading-relaxed text-text-secondary">
          {policy.summary}
        </p>
        <p className="mt-4 text-xs text-text-secondary">
          Last updated: December 2026
        </p>
      </header>

      <div className="mt-10 space-y-4">
        {policy.sections.map((section) => (
          <section
            key={section.heading}
            className="glass gradient-border rounded-2xl p-6"
          >
            <h2 className="font-heading text-lg font-bold text-text-primary">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-3 text-sm leading-relaxed text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets.length > 0 && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-secondary marker:text-accent-electric/60">
                {section.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <footer className="mt-10 border-t border-white/10 pt-6">
        <p className="text-sm leading-relaxed text-text-secondary">
          Questions about this policy can be sent to{" "}
          <a
            href="mailto:nizam14010@gmail.com"
            className="font-medium text-accent-electric transition-colors hover:text-text-primary"
          >
            nizam14010@gmail.com
          </a>{" "}
          or WhatsApp{" "}
          <a
            href="https://wa.me/923329163815"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent-electric transition-colors hover:text-text-primary"
          >
            +92 332 9163815
          </a>
          .
        </p>
      </footer>
    </article>
  );
}
