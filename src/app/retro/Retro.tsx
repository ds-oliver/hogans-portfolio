"use client";

import { useState } from "react";
import Link from "next/link";
import { GITHUB_URL, LINKEDIN_URL } from "@/components/ui/SocialLinks";
import BlockName from "./BlockName";
import StackBlocks from "./StackBlocks";
import styles from "./retro.module.css";

const SERVICES = [
  ["Pipeline builds", "Scheduled, monitored, and documented well enough that someone else can maintain them."],
  ["Mapping and data modeling", "Field-level specs and dimensional models. The spec is a deliverable."],
  ["Validation and reconciliation", "Row counts, value-level comparisons, and exception reports."],
  ["Requirements translation", "I sit with the people who own the process, then write something an engineer can build from."],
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
          <a href="#stack">Stack</a>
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
                I build data pipelines, then prove the numbers landed right.
              </p>
              <p>
                I run Marlen Solutions, a one-person data engineering and solutions
                architecture firm in Portland, Oregon. I work with public agencies and
                enterprise teams on utilities and energy, insurance, and payroll systems.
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
          <h2>Years of bid tabs, one pipeline</h2>
          <div className={styles.work}>
            <div>
              <p>
                The Port of Portland had years of bid tab data spread across separate
                workbooks, with the same pay item written many different ways. There was no
                way to compare line items across projects.
              </p>
              <p>
                I built a layered Databricks pipeline that maps those descriptions to Port
                cost codes and feeds Power BI. Port staff change a mapping by editing a
                file. If an edit is bad, the load halts and says so.
              </p>
            </div>
            <dl className={styles.results}>
              <div>
                <dt>Scheduled run</dt>
                <dd>about 5 minutes</dd>
              </div>
              <div>
                <dt>Saved on lookups, by the Port&apos;s estimate</dt>
                <dd>over 1 hour per bid</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="stack">
          <h2>What I work with</h2>
          <p className={styles.legend}>
            One block per tool. <span className={styles.solid} aria-hidden="true" /> Solid means
            I have built and supported it in production.{" "}
            <span className={styles.outline} aria-hidden="true" /> Outlined means working
            knowledge.
          </p>
          <StackBlocks />
        </section>

        <section id="services">
          <h2>What you can hire me for</h2>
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
          <h2>Tell me what the data should say</h2>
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
          <dl className={styles.details}>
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
