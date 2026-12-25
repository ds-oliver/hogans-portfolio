"use client";

import { useState, type CSSProperties } from "react";
import styles from "./retro.module.css";

// 5x7 dot-matrix glyphs, the character cell used by matrix printers.
const GLYPHS: Record<string, string[]> = {
  H: ["X...X", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  O: [".XXX.", "X...X", "X...X", "X...X", "X...X", "X...X", ".XXX."],
  G: [".XXX.", "X...X", "X....", "X.XXX", "X...X", "X...X", ".XXX."],
  A: [".XXX.", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  N: ["X...X", "XX..X", "XX..X", "X.X.X", "X..XX", "X..XX", "X...X"],
};

const NAME = "HOGAN";

interface Block {
  id: number;
  letter: string;
  row: number;
  column: number;
  gridColumn: number;
}

const BLOCKS: Block[] = [...NAME]
  .flatMap((letter, i) =>
    GLYPHS[letter].flatMap((line, row) =>
      [...line].flatMap((cell, column) =>
        cell === "X"
          ? [{ letter, row: row + 1, column: column + 1, gridColumn: i * 6 + column + 1 }]
          : [],
      ),
    ),
  )
  .map((block, id) => ({ ...block, id }));

export default function BlockName() {
  const [missing, setMissing] = useState<number[]>([]);

  const toggle = (id: number) =>
    setMissing((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const dropOne = () => {
    const present = BLOCKS.filter((b) => !missing.includes(b.id));
    if (present.length === 0) return;
    toggle(present[Math.floor(Math.random() * present.length)].id);
  };

  const landed = BLOCKS.length - missing.length;
  const last = missing.length ? BLOCKS[missing[missing.length - 1]] : null;
  const others = missing.length - 1;

  return (
    <div>
      <div className={styles.name} aria-hidden="true">
        {BLOCKS.map((b) => (
          <span
            key={b.id}
            onClick={() => toggle(b.id)}
            className={missing.includes(b.id) ? styles.dropped : styles.block}
            style={
              {
                gridColumn: b.gridColumn,
                gridRow: b.row,
                "--delay": `${b.gridColumn * 22}ms`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className={styles.check}>
        <p className={styles.mono} aria-live="polite">
          {last ? (
            <>
              <strong>
                {BLOCKS.length} sent, {landed} landed.
              </strong>{" "}
              Missing: letter {last.letter}, row {last.row}, column {last.column}
              {others > 0 && `, and ${others} more`}.
            </>
          ) : (
            <>
              <strong>
                {BLOCKS.length} sent, {landed} landed.
              </strong>{" "}
              Remove a block to test the count.
            </>
          )}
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
