"use client";

import { useState } from "react";
import Link from "next/link";
import { GITHUB_URL, LINKEDIN_URL } from "@/components/ui/SocialLinks";
import BlockName from "./BlockName";
import StackBlocks from "./StackBlocks";
import styles from "./retro.module.css";

const SERVICES = [
  ["Pipeline builds", "Scheduled, monitored, and documented well enough that someone else can maintain them."],
  ["Mapping and data modeling", "Field-level mapping documents and dimensional models."],
  ["Validation and reconciliation", "Row counts, value-level comparisons, and exception reports."],
  ["Requirements translation", "I sit with the people who own the process, then write something an engineer can build from."],
];

const PROJECT = [
  ["Source", "Bid tabulation workbooks: the line-item prices contractors submit for a project. Layout and naming varied from file to file."],
  ["Platform", "Databricks, in layers from raw files through reporting tables. Power BI reads the output on a schedule."],
  ["Matching", "Descriptions map to cost codes through reference files that Port staff edit themselves. The load stops if an edit is invalid."],
  ["Run time", "One scheduled job, about five minutes."],
  ["Time saved", "Over an hour per bid on lookups, by the Port's own estimate."],
];

const DETAILS = [
  ["Entity", "Marlen Solutions LLC, single-member Oregon LLC"],
  ["Registry", "Oregon Registry No. 258911594"],
  ["Liability", "$1M per occurrence, $2M aggregate"],
  ["E&O", "$1M per claim"],
  ["Address", "1109 SE 72nd Ave, Portland, OR 97215"],
];

// Canonical mark_small_dark from brand/svg, inlined so it can carry its dark
// tile when the page is inverted.
function Mark() {
  return (
    <svg viewBox="0 0 56 56" width="28" height="28" aria-hidden="true" className={styles.mark}>
      <rect x="6" y="8" width="44" height="13" />
      <rect x="10" y="23" width="36" height="13" />
      <rect x="14" y="38" width="28" height="13" />
    </svg>
  );
}

export default function Retro() {
  const [light, setLight] = useState(false);

  return (
    <div className={styles.page} data-theme={light ? "light" : "dark"}>
      <header className={styles.header}>
        <Link href="/retro" className={styles.brand}>
          <Mark />
          <span>
            <strong>Marlen</strong> Solutions
          </span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#work">Work</a>
          <a href="#stack">Tools</a>
          <a href="#contact">Contact</a>
          <button type="button" className={styles.key} aria-pressed={light} onClick={() => setLight(!light)}>
            Invert
          </button>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <h1 className="sr-only">Hogan Marhoefer, Marlen Solutions</h1>
          <BlockName />
          <div className={styles.intro}>
            <div>
              <p className={styles.headline}>
                Data Engineering and Solutions Architecting
              </p>
              <p>
                I run Marlen Solutions, a one-person firm in Portland, Oregon. I build data
                pipelines, map the source systems they pull from, and write the checks that
                confirm the data loaded correctly. I work with public agencies and enterprise
                teams on utilities and energy, insurance, and payroll systems.
              </p>
              <p>
                <a className={styles.link} href="mailto:hogan@marlensolutions.com">
                  hogan@marlensolutions.com
                </a>
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hogan.jpg" alt="Hogan Marhoefer" width="960" height="1200" />
          </div>
        </section>

        <section id="work">
          <h2>Work</h2>
          <div className={styles.work}>
            <h3>Historical pricing data, Port of Portland</h3>
            <p>
              The Port had years of pricing records in separate spreadsheets, with the same
              item described in different ways. I built a pipeline that standardizes those
              records, matches each item to the Port&apos;s cost codes, and feeds a Power BI
              report. It runs on a schedule and lists anything it could not match.
            </p>
            <details>
              <summary>Project details</summary>
              <dl className={styles.facts}>
                {PROJECT.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <p>I can go through the design and the results in more depth in a meeting.</p>
          </div>
        </section>

        <section id="stack">
          <h2>Tools</h2>
          <p className={styles.legend}>
            One block per tool. <span className={styles.solid} aria-hidden="true" /> Solid means
            I have built and supported it in production.{" "}
            <span className={styles.outline} aria-hidden="true" /> Outlined means working
            knowledge.
          </p>
          <StackBlocks />
        </section>

        <section id="services">
          <h2>Services</h2>
          <dl className={styles.services}>
            {SERVICES.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.doors} aria-label="More">
          <Link href="/#architecture">
            <strong>Architecture diagrams</strong>
            <span>Patterns from delivered work, with client details removed.</span>
          </Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <strong>GitHub</strong>
            <span>Public repositories and what I have been working on.</span>
          </a>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p className={styles.contact}>
            <a className={styles.link} href="mailto:hogan@marlensolutions.com">
              hogan@marlensolutions.com
            </a>
            <a className={styles.link} href="tel:+15032675947">
              503-267-5947
            </a>
            <a className={styles.link} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
          <dl className={styles.facts}>
            {DETAILS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}
