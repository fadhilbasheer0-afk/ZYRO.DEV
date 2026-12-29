"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, RefreshCw } from "lucide-react";
import { FALLBACK_REPOS, PROFILE } from "@/data/portfolio";
import type { GitHubRepo } from "@/types/portfolio";
import { formatRelativeDate } from "@/lib/utils";

const CACHE_KEY = "zyro_github_repos_v1";
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [status, setStatus] = useState<"idle" | "loading" | "live" | "fallback">(
    "idle"
  );

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached) as {
            timestamp: number;
            data: GitHubRepo[];
          };
          if (
            Date.now() - parsed.timestamp < CACHE_TTL_MS &&
            Array.isArray(parsed.data) &&
            parsed.data.length > 0
          ) {
            if (active) {
              setRepos(parsed.data);
              setStatus("live");
            }
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      setStatus("loading");
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
          {
            headers: { Accept: "application/vnd.github+json" },
          }
        );
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const data = (await res.json()) as GitHubRepo[];
        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("Empty repository response");
        }
        const cleaned = data.filter((r) => !r.fork);
        if (active) {
          setRepos(cleaned);
          setStatus("live");
        }
        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), data: cleaned })
          );
        } catch {
          // Ignore storage quota errors
        }
      } catch {
        if (active) {
          setRepos(FALLBACK_REPOS);
          setStatus("fallback");
        }
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#4B8DFF]">
              06 / OPEN SOURCE & CODE
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
              GITHUB{" "}
              <span className="text-gradient-electric">REPOSITORIES.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#92929B]">
              {status === "loading" ? (
                <RefreshCw className="h-3 w-3 animate-spin text-[#4B8DFF]" />
              ) : (
                <span
                  className={`h-2 w-2 rounded-full ${
                    status === "live" ? "bg-[#4B8DFF]" : "bg-[#8A5CFF]"
                  }`}
                />
              )}
              {status === "live"
                ? "Synced with GitHub API"
                : status === "loading"
                ? "Syncing..."
                : "Verified local snapshot"}
            </span>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-all hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15"
            >
              <Github className="h-3.5 w-3.5" />
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Repository grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101014]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4B8DFF]/45 hover:bg-[#14141B]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#4B8DFF] transition-colors">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#92929B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#92929B]">
                  {repo.description || "Public repository on GitHub."}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#92929B]">
                <span className="inline-flex items-center gap-2 text-white/80">
                  <span className="h-2 w-2 rounded-full bg-[#4B8DFF]" />
                  {repo.language || "Code"}
                </span>
                <span>{formatRelativeDate(repo.updated_at)}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
