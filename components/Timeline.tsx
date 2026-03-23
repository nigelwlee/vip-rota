"use client";

import {
  timelineRows,
  cetHourAt,
  toLocal,
  fmtHour,
  shiftToColumns,
} from "./data";
import type { Person } from "./data";
import styles from "./Timeline.module.css";

// ── Layout constants ───────────────────────────────────────────────
const LABEL_W = 140;
const COL_W = 44;
const COLS = 24;
const CHART_W = COL_W * COLS;
const TOTAL_W = LABEL_W + CHART_W;

const HEADER_H = 36;
const PERSON_ROW_H = 64;
const TZ_ROW_H = 32;

// ── Helper: render shift bars for a person ─────────────────────────
function renderBars(
  p: Person,
  y: number,
  rowH: number
): React.ReactElement[] {
  const els: React.ReactElement[] = [];
  const barH = 24;
  const barY = y + (rowH - barH) / 2 + 8; // offset for local time labels

  // Flex bars (behind core)
  if (p.flexStart !== null && p.flexEnd !== null) {
    const ranges = shiftToColumns(p.flexStart, p.flexEnd);
    ranges.forEach(([s, e], i) => {
      els.push(
        <rect
          key={`flex-${p.id}-${i}`}
          x={LABEL_W + s * COL_W}
          y={barY}
          width={(e - s) * COL_W}
          height={barH}
          rx={4}
          fill={p.barColor}
          opacity={0.18}
        />
      );
    });
  }

  // Core bars
  const coreRanges = shiftToColumns(p.coreStart, p.coreEnd);
  let totalCoreCols = 0;
  coreRanges.forEach(([s, e]) => (totalCoreCols += e - s));

  coreRanges.forEach(([s, e], i) => {
    els.push(
      <rect
        key={`core-${p.id}-${i}`}
        x={LABEL_W + s * COL_W}
        y={barY}
        width={(e - s) * COL_W}
        height={barH}
        rx={4}
        fill={p.barColor}
        opacity={0.9}
      />
    );
  });

  // Core label — place on the first (or only) core segment
  const firstCore = coreRanges[0];
  if (firstCore) {
    const [s, e] = firstCore;
    const labelSegW = (e - s) * COL_W;
    // Only show label if the segment is wide enough
    if (labelSegW > 50) {
      els.push(
        <text
          key={`core-label-${p.id}`}
          x={LABEL_W + s * COL_W + labelSegW / 2}
          y={barY + barH / 2 + 1}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#FFFFFF"
          fontSize={11}
          fontWeight={500}
          fontFamily="'IBM Plex Sans', sans-serif"
        >
          {totalCoreCols}h core
        </text>
      );
    }
  }

  return els;
}

// ── Main component ─────────────────────────────────────────────────
export default function Timeline() {
  // Calculate total height
  let totalH = HEADER_H;
  for (const row of timelineRows) {
    totalH += row.type === "person" ? PERSON_ROW_H : TZ_ROW_H;
  }

  let cursorY = HEADER_H;

  return (
    <div>
      <div className={styles.wrapper}>
        <svg
          width={TOTAL_W}
          height={totalH}
          viewBox={`0 0 ${TOTAL_W} ${totalH}`}
          style={{ display: "block", minWidth: TOTAL_W }}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* ── Header row ─────────────────────────────── */}
          <rect x={0} y={0} width={TOTAL_W} height={HEADER_H} fill="#F2F1ED" />
          <text
            x={LABEL_W / 2}
            y={HEADER_H / 2 + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#9B9789"
            fontSize={11}
            fontWeight={500}
            fontFamily="'IBM Plex Mono', monospace"
          >
            CET (GMT+1)
          </text>
          {Array.from({ length: COLS }).map((_, i) => {
            const h = cetHourAt(i);
            return (
              <text
                key={`hdr-${i}`}
                x={LABEL_W + i * COL_W + COL_W / 2}
                y={HEADER_H / 2 + 1}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#9B9789"
                fontSize={11}
                fontFamily="'IBM Plex Mono', monospace"
              >
                {fmtHour(h)}
              </text>
            );
          })}

          {/* ── Grid lines ─────────────────────────────── */}
          {Array.from({ length: COLS + 1 }).map((_, i) => (
            <line
              key={`vl-${i}`}
              x1={LABEL_W + i * COL_W}
              y1={HEADER_H}
              x2={LABEL_W + i * COL_W}
              y2={totalH}
              stroke="#E2E0DA"
              strokeWidth={0.5}
            />
          ))}

          {/* ── Rows ───────────────────────────────────── */}
          {timelineRows.map((row, idx) => {
            const rowY = cursorY;
            const rowH =
              row.type === "person" ? PERSON_ROW_H : TZ_ROW_H;
            cursorY += rowH;

            if (row.type === "tz") {
              return (
                <g key={`tz-${idx}`}>
                  {/* Background */}
                  <rect
                    x={0}
                    y={rowY}
                    width={TOTAL_W}
                    height={rowH}
                    fill="#F2F1ED"
                  />
                  {/* Dashed borders */}
                  <line
                    x1={0}
                    y1={rowY}
                    x2={TOTAL_W}
                    y2={rowY}
                    stroke="#D4D2CB"
                    strokeWidth={1}
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={0}
                    y1={rowY + rowH}
                    x2={TOTAL_W}
                    y2={rowY + rowH}
                    stroke="#D4D2CB"
                    strokeWidth={1}
                    strokeDasharray="4 3"
                  />
                  {/* Label */}
                  <text
                    x={12}
                    y={rowY + rowH / 2 + 1}
                    dominantBaseline="central"
                    fill="#9B9789"
                    fontSize={11}
                    fontFamily="'IBM Plex Mono', monospace"
                  >
                    {row.tz.label}
                  </text>
                  {/* Local hours */}
                  {Array.from({ length: COLS }).map((_, i) => {
                    const cetH = cetHourAt(i);
                    const localH = toLocal(cetH, row.tz.cetOffset);
                    return (
                      <text
                        key={`tz-h-${idx}-${i}`}
                        x={LABEL_W + i * COL_W + COL_W / 2}
                        y={rowY + rowH / 2 + 1}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#9B9789"
                        fontSize={10}
                        fontFamily="'IBM Plex Mono', monospace"
                      >
                        {fmtHour(localH)}
                      </text>
                    );
                  })}
                </g>
              );
            }

            // Person row
            const p = row.person;
            return (
              <g key={`person-${p.id}`}>
                {/* Row border bottom */}
                <line
                  x1={0}
                  y1={rowY + rowH}
                  x2={TOTAL_W}
                  y2={rowY + rowH}
                  stroke="#E2E0DA"
                  strokeWidth={0.5}
                />
                {/* Label: name + timezone stacked */}
                <text
                  x={12}
                  y={rowY + 18}
                  dominantBaseline="central"
                  fill="#1A1A1A"
                  fontSize={13}
                  fontWeight={600}
                  fontFamily="'IBM Plex Sans', sans-serif"
                >
                  {p.name}
                </text>
                <text
                  x={12}
                  y={rowY + 33}
                  dominantBaseline="central"
                  fill="#9B9789"
                  fontSize={10}
                  fontFamily="'IBM Plex Mono', monospace"
                >
                  {p.timezoneLabel}
                </text>

                {/* Local time labels across columns */}
                {Array.from({ length: COLS }).map((_, i) => {
                  const cetH = cetHourAt(i);
                  const localH = toLocal(cetH, p.cetOffset);
                  return (
                    <text
                      key={`lt-${p.id}-${i}`}
                      x={LABEL_W + i * COL_W + COL_W / 2}
                      y={rowY + 12}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#B5B3A9"
                      fontSize={9}
                      fontFamily="'IBM Plex Mono', monospace"
                    >
                      {fmtHour(localH)}
                    </text>
                  );
                })}

                {/* Shift bars */}
                {renderBars(p, rowY, rowH)}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <div
            className={styles.legendSwatch}
            style={{ background: "#6B6960", opacity: 0.9 }}
          />
          <span>Core hours (max 8h)</span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={styles.legendSwatch}
            style={{ background: "#6B6960", opacity: 0.18 }}
          />
          <span>Flex hours</span>
        </div>
        <div className={styles.legendItem}>
          <div
            className={styles.legendSwatch}
            style={{
              background: "transparent",
              border: "1px dashed #9B9789",
            }}
          />
          <span>CS backstop</span>
        </div>
      </div>
    </div>
  );
}
