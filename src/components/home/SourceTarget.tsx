"use client";

import { useState, type CSSProperties } from "react";
import styles from "./home.module.css";

const COLUMNS = 14;
const ROWS = 7;

// Target layout: how many records land in each row, grouped by type.
const TARGET_ROWS = [
  { row: 1, records: 12, type: 1 },
  { row: 2, records: 12, type: 1 },
  { row: 4, records: 9, type: 2 },
  { row: 5, records: 9, type: 2 },
  { row: 7, records: 7, type: 3 },
];

interface Cell {
  row: number;
  column: number;
}

interface Block {
  id: number;
  type: number;
  source: Cell;
  target: Cell;
}

// Every cell of the source grid in a fixed shuffled order. Seeded, so the
// server and the browser draw the same picture.
function scatter(): Cell[] {
  const cells = Array.from({ length: ROWS * COLUMNS }, (_, i) => ({
    row: Math.floor(i / COLUMNS) + 1,
    column: (i % COLUMNS) + 1,
  }));
  let seed = 27908;
  for (let i = cells.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  return cells;
}

const SCATTERED = scatter();

const BLOCKS: Block[] = TARGET_ROWS.flatMap(({ row, records, type }) =>
  Array.from({ length: records }, (_, i) => ({ type, target: { row, column: i + 1 } })),
).map((block, id) => ({ ...block, id, source: SCATTERED[id] }));

export default function SourceTarget() {
  const [missing, setMissing] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);

  const toggle = (id: number) =>
    setMissing((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const dropOne = () => {
    const present = BLOCKS.filter((b) => !missing.includes(b.id));
    if (present.length === 0) return;
    toggle(present[Math.floor(Math.random() * present.length)].id);
  };

  const landed = BLOCKS.length - missing.length;
  const last = missing.length ? BLOCKS[missing[missing.length - 1]].target : null;
  const others = missing.length - 1;

  const grid = (side: "source" | "target") => (
    <div className={styles.grid} data-side={side}>
      {BLOCKS.map((b) => (
        <span
          key={b.id}
          data-type={b.type}
          data-active={active === b.id}
          className={missing.includes(b.id) ? styles.dropped : styles.block}
          onClick={() => toggle(b.id)}
          onPointerEnter={() => setActive(b.id)}
          onPointerLeave={() => setActive(null)}
          style={
            {
              gridRow: b[side].row,
              gridColumn: b[side].column,
              "--delay": `${b.id * 16}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );

  return (
    <div>
      <div className={styles.sides} aria-hidden="true">
        <div>
          <p className={styles.mono}>Source</p>
          {grid("source")}
        </div>
        <div>
          <p className={styles.mono}>Target</p>
          {grid("target")}
        </div>
      </div>

      <div className={styles.check}>
        <p className={styles.mono} aria-live="polite">
          <strong>
            {BLOCKS.length} sent, {landed} landed.
          </strong>{" "}
          {last
            ? `Missing: target row ${last.row}, column ${last.column}${others > 0 ? `, and ${others} more` : ""}.`
            : "Remove a block to test the count."}
        </p>
        <div className={styles.checkActions}>
          <button type="button" className={styles.key} onClick={dropOne} disabled={landed === 0}>
            Drop a block
          </button>
          <button
            type="button"
            className={styles.key}
            onClick={() => setMissing([])}
            disabled={missing.length === 0}
          >
            Reload
          </button>
        </div>
      </div>
    </div>
  );
}
