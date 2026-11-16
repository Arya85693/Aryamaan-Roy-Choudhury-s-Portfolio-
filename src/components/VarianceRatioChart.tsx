"use client";

import { useState } from "react";

type Row = { group: string; note?: string; atp: number; wta: number };

// The axis is centred on what matters: how far each ratio sits from 1.00 (pure chance).
const MIN = 0.8;
const MAX = 1.4;
const TICKS = [0.8, 1.0, 1.2, 1.4];
const CHANCE = 1.0;
const pos = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;
const fmt = (v: number) => v.toFixed(2);

// Labels sit in a fixed-width column so the gridlines can run unbroken down the plot column beside them.
const LABEL_COL = "w-[8.5rem] shrink-0 pr-3 sm:w-[10rem]";
const PLOT_INSET = "left-[8.5rem] sm:left-[10rem]";

function AtpDot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block h-3 w-3 rounded-full bg-chart-atp ring-2 ring-ink-850 ${className}`} />;
}

function WtaDot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block h-2.5 w-2.5 rotate-45 bg-chart-wta ring-2 ring-ink-850 ${className}`} />;
}

/**
 * Figure 3 of the big-match paper as a dot plot: for each kind of match, the spread of players' results divided by
 * the spread chance alone would produce. ATP and WTA get different colors and shapes (circle, diamond), so identity
 * never relies on color alone. Hovering, focusing, or tapping a row shows its values in the readout above the plot.
 */
export default function VarianceRatioChart({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : rows[active];

  return (
    <figure className="border border-line bg-ink-850 p-5 sm:p-6">
      <p className="eyebrow">From the paper · Figure 3</p>
      <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-paper">
        Big-match records vary about as much as chance
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-paper-muted">
        <span className="flex items-center gap-2">
          <AtpDot /> ATP
        </span>
        <span className="flex items-center gap-2">
          <WtaDot /> WTA
        </span>
      </div>

      {/* Readout: values for the row under the pointer or keyboard focus. */}
      <p aria-hidden className="figures mt-4 min-h-[1.25rem] text-xs text-paper-dim">
        {current ? (
          <>
            <span className="text-paper">{current.group}</span>
            <span className="text-paper-muted">
              {" "}
              · ATP {fmt(current.atp)} · WTA {fmt(current.wta)}
            </span>
          </>
        ) : (
          "Hover or tap a row for its values"
        )}
      </p>

      <div className="relative mt-2">
        {/* "Chance" label above the reference line. */}
        <div aria-hidden className="flex">
          <div className={LABEL_COL} />
          <div className="relative h-5 flex-1">
            <span
              className="absolute bottom-1 -translate-x-1/2 text-xs font-medium text-paper-muted"
              style={{ left: `${pos(CHANCE)}%` }}
            >
              Chance
            </span>
          </div>
        </div>

        <ul className="relative">
          {rows.map((row, i) => (
            <li
              key={row.group}
              tabIndex={0}
              aria-label={`${row.group}${row.note ? ` (${row.note})` : ""}: ATP ${fmt(row.atp)}, WTA ${fmt(row.wta)}. 1.00 is chance.`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
              className={`flex cursor-default items-center py-1.5 transition-colors ${
                active === i ? "bg-paper/[0.05]" : ""
              }`}
            >
              <div aria-hidden className={`${LABEL_COL} pl-2 text-sm leading-tight text-paper`}>
                {row.group}
                {row.note && <span className="block text-xs text-paper-dim">{row.note}</span>}
              </div>
              {/* ATP on the upper lane, WTA on the lower, so close values never overlap. */}
              <div aria-hidden className="relative h-7 flex-1">
                {/* Inline left keeps each position exact; Tailwind can't generate data-driven offsets. */}
                <span
                  className="absolute top-[30%] z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos(row.atp)}%` }}
                >
                  <AtpDot />
                </span>
                <span
                  className="absolute top-[70%] z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos(row.wta)}%` }}
                >
                  <WtaDot />
                </span>
                {/* One selective direct label: the only clear excess in the figure. */}
                {row.wta >= 1.25 && (
                  <span
                    className="figures absolute top-[70%] -translate-y-1/2 pr-2.5 text-xs font-medium text-paper"
                    style={{ right: `${100 - pos(row.wta)}%` }}
                  >
                    {fmt(row.wta)}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {/* Gridlines run behind the dots, through every row. The chance line is the strongest. */}
        <div aria-hidden className={`pointer-events-none absolute bottom-0 right-0 top-5 ${PLOT_INSET}`}>
          {TICKS.map((t) => (
            <span
              key={t}
              className={`absolute inset-y-0 w-px ${t === CHANCE ? "bg-paper/50" : "bg-line"}`}
              style={{ left: `${pos(t)}%` }}
            />
          ))}
        </div>
      </div>

      {/* Axis. */}
      <div aria-hidden className="flex">
        <div className={LABEL_COL} />
        <div className="flex-1">
          <div className="relative h-6 border-t border-line">
            {TICKS.map((t) => (
              <span
                key={t}
                className="figures absolute top-1.5 -translate-x-1/2 text-xs text-paper-dim"
                style={{ left: `${pos(t)}%` }}
              >
                {fmt(t)}
              </span>
            ))}
          </div>
          <p className="mt-1 text-xs text-paper-dim">Observed variance ÷ variance from chance</p>
        </div>
      </div>

      <figcaption className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-paper-muted">
        Spread of players’ results against a calibrated Elo forecast, divided by the spread chance alone would produce,
        2000 – May 2026; players with at least 10 matches of each kind. 1.00 is pure chance. The only clear excess, in
        regular WTA matches, points to form that Elo is slow to track, not to pressure.
      </figcaption>
    </figure>
  );
}
