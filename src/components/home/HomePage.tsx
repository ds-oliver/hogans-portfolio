"use client";

import { useState } from "react";
import Link from "next/link";
import type { Diagram } from "@/lib/diagrams";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import Activity from "./Activity";
import ContactForm from "./ContactForm";
import Diagrams from "./Diagrams";
import Integration from "./Integration";
import SourceTarget from "./SourceTarget";
import StackBlocks from "./StackBlocks";
import Work, { Facts, Rows } from "./Work";
import styles from "./home.module.css";

const SERVICES = [
  ["Pipeline builds", "Scheduled, monitored, and documented well enough that someone else can maintain them."],
  ["Mapping and data modeling", "Field-level mapping documents and dimensional models."],
  ["Validation and reconciliation", "Row counts, value-level comparisons, and exception reports."],
  ["Requirements translation", "I sit with the people who own the process, then write something an engineer can build from."],
];

const FIRM = [
  ["Principal", "Hogan Marhoefer, M.S. Applied Data Science for Business"],
  ["Entity", "Marlen Solutions LLC, single-member Oregon LLC"],
  ["Registry", "Oregon Registry No. 258911594"],
  ["Liability", "$1M per occurrence, $2M aggregate"],
  ["Cyber", "$100K per year, on the liability policy"],
  ["E&O", "$1M per claim"],
  ["Invoicing", "Purchase orders, contract line items, or the format your AP system expects"],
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

export default function HomePage({ diagrams, legend }: { diagrams: Diagram[]; legend: string }) {
  const [light, setLight] = useState(false);

  return (
    <div className={styles.page} data-theme={light ? "light" : "dark"}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>
          <Mark />
          <span>
            <strong>Marlen</strong> Solutions
          </span>
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#work">Work</a>
          <a href="#tools">Tools</a>
          <a href="#diagrams">Diagrams</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className={styles.key} aria-pressed={light} onClick={() => setLight(!light)}>
          Invert
        </button>
      </header>

      <main>
        <section className={styles.hero}>
          <SourceTarget />
          <div className={styles.intro}>
            <h1>
              <span className="sr-only">Marlen Solutions, </span>
              Data Engineering and Solutions Architecting
            </h1>
            <p>
              Marlen Solutions is a one-person firm in Portland, Oregon. I build data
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
        </section>

        <Work />

        <Integration />

        <section id="services">
          <h2>Services</h2>
          <Rows items={SERVICES} />
        </section>

        <section id="tools">
          <h2>Tools</h2>
          <p className={styles.lead}>
            One block per tool. <span className={styles.solid} aria-hidden="true" /> Solid means
            I have built and supported it in production.{" "}
            <span className={styles.outline} aria-hidden="true" /> Outlined means working
            knowledge.
          </p>
          <StackBlocks />
        </section>

        <section id="diagrams">
          <h2>Diagrams</h2>
          <p className={styles.lead}>
            Architecture patterns drawn from delivered work, with client details removed.
          </p>
          <Diagrams diagrams={diagrams} legend={legend} />
        </section>

        <section id="github">
          <h2>GitHub</h2>
          <Activity />
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className={styles.contact}>
            <ContactForm />
            <div>
              <div className={styles.person}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hogan.jpg" alt="Hogan Marhoefer" width="960" height="1200" loading="lazy" />
                <ul className={styles.direct}>
                  <li>
                    <a className={styles.link} href="mailto:hogan@marlensolutions.com">
                      hogan@marlensolutions.com
                    </a>
                  </li>
                  <li>
                    <a className={styles.link} href="tel:+15032675947">
                      503-267-5947
                    </a>
                  </li>
                  <li>
                    <a className={styles.link} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a className={styles.link} href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
              <Facts items={FIRM} />
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          Marlen Solutions LLC | 1109 SE 72nd Ave, Portland, OR 97215 | Oregon Registry No. 258911594
        </p>
        <Link className={styles.link} href="/privacy">
          Privacy
        </Link>
      </footer>
    </div>
  );
}
