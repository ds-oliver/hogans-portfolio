"use client";

import { useRef, useState } from "react";
import type { Diagram, Practice } from "@/lib/diagrams";
import styles from "./retro.module.css";

const PRACTICES: [Practice, string][] = [
  ["data-engineering", "Data engineering"],
  ["analytics-engineering", "Analytics"],
  ["process-automation", "Process automation"],
  ["solutions-architecture", "Solutions architecture"],
];

function Svg({ markup }: { markup: string }) {
  return <div className="diagram" dangerouslySetInnerHTML={{ __html: markup }} />;
}

export default function Diagrams({ diagrams, legend }: { diagrams: Diagram[]; legend: string }) {
  const [current, setCurrent] = useState(
    () => diagrams.find((d) => d.practice === PRACTICES[0][0]) ?? diagrams[0],
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = diagrams.filter((d) => d.practice === current.practice);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Practice area">
        {PRACTICES.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={styles.key}
            aria-pressed={current.practice === id}
            onClick={() => setCurrent(diagrams.find((d) => d.practice === id) ?? current)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.gallery}>
        <ul>
          {visible.map((d) => (
            <li key={d.slug}>
              <button type="button" aria-pressed={d.slug === current.slug} onClick={() => setCurrent(d)}>
                {d.title}
              </button>
            </li>
          ))}
        </ul>
        <div>
          <div className={styles.frame}>
            <Svg markup={current.svg} />
          </div>
          <p className={styles.caption} aria-live="polite">
            {current.caption}
          </p>
          <button type="button" className={styles.key} onClick={() => dialog.current?.showModal()}>
            Full screen
          </button>
        </div>
      </div>

      <details className={styles.legendKey}>
        <summary>How to read these diagrams</summary>
        <div className={styles.frame}>
          <Svg markup={legend} />
        </div>
      </details>

      <dialog ref={dialog} className={styles.dialog} aria-label={current.title}>
        <div className={styles.dialogBar}>
          <strong>{current.title}</strong>
          <button type="button" className={styles.key} onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <div className={styles.dialogBody}>
          <Svg markup={current.svg} />
        </div>
      </dialog>
    </>
  );
}
