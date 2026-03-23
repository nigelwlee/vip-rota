import { people, DAYS, isWeekend } from "./data";
import styles from "./WeekView.module.css";

const COL_W = 80;
const ROW_H = 44;
const LABEL_W = 140;
const HEADER_H = 32;
const COLS = 7;
const ROWS = people.length;
const TOTAL_W = LABEL_W + COL_W * COLS;
const TOTAL_H = HEADER_H + ROW_H * ROWS;

export default function WeekView() {
  return (
    <div className={styles.wrapper}>
      <svg
        width={TOTAL_W}
        height={TOTAL_H}
        viewBox={`0 0 ${TOTAL_W} ${TOTAL_H}`}
        style={{ display: "block", minWidth: TOTAL_W }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Weekend column tint */}
        {DAYS.map((_, di) => {
          if (!isWeekend(di)) return null;
          return (
            <rect
              key={`wk-bg-${di}`}
              x={LABEL_W + di * COL_W}
              y={0}
              width={COL_W}
              height={TOTAL_H}
              fill="#F2F1ED"
            />
          );
        })}

        {/* Header */}
        {DAYS.map((d, i) => (
          <text
            key={`dh-${i}`}
            x={LABEL_W + i * COL_W + COL_W / 2}
            y={HEADER_H / 2 + 1}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#9B9789"
            fontSize={12}
            fontWeight={500}
            fontFamily="'IBM Plex Sans', sans-serif"
          >
            {d}
          </text>
        ))}

        {/* Grid lines */}
        <line
          x1={LABEL_W}
          y1={HEADER_H}
          x2={TOTAL_W}
          y2={HEADER_H}
          stroke="#E2E0DA"
          strokeWidth={0.5}
        />
        {people.map((_, ri) => (
          <line
            key={`hl-${ri}`}
            x1={0}
            y1={HEADER_H + (ri + 1) * ROW_H}
            x2={TOTAL_W}
            y2={HEADER_H + (ri + 1) * ROW_H}
            stroke="#E2E0DA"
            strokeWidth={0.5}
          />
        ))}

        {/* Rows */}
        {people.map((p, ri) => {
          const rowY = HEADER_H + ri * ROW_H;
          return (
            <g key={p.id}>
              {/* Label */}
              <text
                x={12}
                y={rowY + ROW_H / 2 + 1}
                dominantBaseline="central"
                fill="#1A1A1A"
                fontSize={13}
                fontWeight={500}
                fontFamily="'IBM Plex Sans', sans-serif"
              >
                {p.name}
              </text>

              {/* Day cells */}
              {DAYS.map((_, di) => {
                const isOn = p.workDays.includes(di);
                const cx = LABEL_W + di * COL_W + COL_W / 2;
                const cy = rowY + ROW_H / 2;
                const rw = COL_W - 12;
                const rh = ROW_H - 14;

                return (
                  <g key={`${p.id}-${di}`}>
                    <rect
                      x={cx - rw / 2}
                      y={cy - rh / 2}
                      width={rw}
                      height={rh}
                      rx={6}
                      fill={isOn ? p.barColor : "#E8E6E1"}
                      opacity={isOn ? 0.9 : 0.5}
                    />
                    <text
                      x={cx}
                      y={cy + 1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isOn ? "#FFFFFF" : "#9B9789"}
                      fontSize={11}
                      fontWeight={500}
                      fontFamily="'IBM Plex Sans', sans-serif"
                    >
                      {isOn ? "On" : "Off"}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
