"use client";

import { useEffect, useState } from "react";
import snapshot from "@/data/github.json";
import styles from "./retro.module.css";

type Snapshot = typeof snapshot;

const DAY = 86_400_000;
const PHONE_WEEKS = 26;

// Repo names to keep off this page.
const HIDDEN_REPOS = new Set(["PDX-Bid-Tabs"]);

const formatDate = (time: string | number, options: Intl.DateTimeFormatOptions) =>
  new Date(time).toLocaleDateString("en-US", { timeZone: "UTC", ...options });

function isSnapshot(value: unknown): value is Snapshot {
  const v = value as Snapshot | null;
  return !!v && Array.isArray(v.weeks) && Array.isArray(v.languages) && Array.isArray(v.repos) && v.repos.length > 0;
}

function Calendar({ data }: { data: Snapshot }) {
  const start = new Date(`${data.calendarStart}T00:00:00Z`).getTime();
  const lead = new Date(start).getUTCDay();
  const days = data.weeks.flat();
  const max = Math.max(1, ...days);
  const cells = [...Array<null>(lead).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);

  return (
    <div
      className={styles.calendar}
      role="img"
      aria-label={`${data.contributionsLastYear} contributions in the last year`}
    >
      {cells.map((count, i) => {
        const older = Math.floor(i / 7) < weeks - PHONE_WEEKS;
        // Square root so a light day still shows next to a heavy one.
        const level = count ? Math.ceil(Math.sqrt(count / max) * 4) : 0;
        return (
          <span
            key={i}
            data-level={count === null ? undefined : level}
            data-older={older}
            title={
              count === null
                ? undefined
                : `${formatDate(start + (i - lead) * DAY, { month: "short", day: "numeric", year: "numeric" })}: ${count}`
            }
          />
        );
      })}
    </div>
  );
}

export default function Activity() {
  // Build-time snapshot first, then live data from functions/api/github.ts.
  const [data, setData] = useState<Snapshot>(snapshot);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((live) => {
        if (isSnapshot(live)) setData(live);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const languages = data.languages
    .filter((l) => l.share >= 0.01 && l.name !== "Other")
    .map((l) => `${l.name} ${Math.round(l.share * 100)}%`)
    .join(", ");

  return (
    <>
      <p className={styles.lead}>
        {data.contributionsLastYear} contributions in the last year. Languages by commits:{" "}
        {languages}.
      </p>
      <Calendar data={data} />
      <ul className={styles.repos}>
        {data.repos
          .filter((repo) => !HIDDEN_REPOS.has(repo.name))
          .map((repo) => (
            <li key={repo.name}>
              <a href={repo.url} target="_blank" rel="noopener noreferrer">
                <strong>{repo.name}</strong>
                <span>{repo.description}</span>
                <span>
                  {repo.language}
                  {repo.isFork && ", fork"}
                </span>
              </a>
            </li>
          ))}
      </ul>
      <p className={styles.note}>
        From the GitHub API, updated{" "}
        {formatDate(data.fetchedAt, {
          month: "long",
          day: "numeric",
          year: "numeric",
          timeZone: "America/Los_Angeles",
        })}
        .
      </p>
    </>
  );
}
