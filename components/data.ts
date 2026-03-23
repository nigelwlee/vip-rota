// ── Types ──────────────────────────────────────────────────────────

export interface Person {
  id: string;
  name: string;
  role: string;
  location: string;
  timezone: string;
  timezoneLabel: string; // e.g. "EST : GMT-5"
  gmtOffset: number; // offset from GMT (e.g. -5 for EST)
  cetOffset: number; // offset from CET (e.g. -6 for EST since CET is GMT+1)
  coreStart: number; // CET 24h
  coreEnd: number; // CET 24h
  flexStart: number | null; // CET 24h
  flexEnd: number | null; // CET 24h
  workDays: number[]; // 0=Mon, 1=Tue, ... 6=Sun
  workDaysLabel: string;
  barColor: string;
  avatarBg: string;
  avatarText: string;
  initials: string;
  rationale: string;
}

export interface TimezoneRef {
  label: string;
  cetOffset: number; // offset from CET
}

// ── Data ───────────────────────────────────────────────────────────

export const people: Person[] = [
  {
    id: "head",
    name: "Head of VIP",
    role: "Head",
    location: "Montreal, Canada",
    timezone: "EST",
    timezoneLabel: "EST : GMT-5",
    gmtOffset: -5,
    cetOffset: -6,
    coreStart: 15,
    coreEnd: 23,
    flexStart: null,
    flexEnd: null,
    workDays: [0, 1, 2, 3, 4],
    workDaysLabel: "Mon\u2013Fri",
    barColor: "#6C5CE7",
    avatarBg: "#EDE9FF",
    avatarText: "#4A3DB5",
    initials: "HV",
    rationale:
      "Montreal provides EST coverage aligned with North American VIP clients and evening CET overlap for European handoff.",
  },
  {
    id: "hostA",
    name: "Host A",
    role: "Host",
    location: "Lisbon, Portugal",
    timezone: "CET",
    timezoneLabel: "CET : GMT+1",
    gmtOffset: 1,
    cetOffset: 0,
    coreStart: 9,
    coreEnd: 17,
    flexStart: 17,
    flexEnd: 21,
    workDays: [0, 1, 2, 3, 4],
    workDaysLabel: "Mon\u2013Fri",
    barColor: "#00997A",
    avatarBg: "#E0F5EF",
    avatarText: "#006B56",
    initials: "HA",
    rationale:
      "Lisbon covers the full European business day in CET and provides flex overlap into the evening Americas window.",
  },
  {
    id: "hostB",
    name: "Host B",
    role: "Host",
    location: "Mexico City, Mexico",
    timezone: "CST",
    timezoneLabel: "CST : GMT-6",
    gmtOffset: -6,
    cetOffset: -7,
    coreStart: 17,
    coreEnd: 1,
    flexStart: 15,
    flexEnd: 17,
    workDays: [2, 3, 4, 5, 6],
    workDaysLabel: "Wed\u2013Sun",
    barColor: "#2D6CDF",
    avatarBg: "#E5EEFB",
    avatarText: "#1A4B9E",
    initials: "HB",
    rationale:
      "Mexico City bridges the Americas evening window and covers late-night CET hours, with a Wed\u2013Sun schedule for weekend coverage.",
  },
  {
    id: "hostC",
    name: "Host C",
    role: "Host",
    location: "Manila, Philippines",
    timezone: "PHT",
    timezoneLabel: "PHT : GMT+8",
    gmtOffset: 8,
    cetOffset: 7,
    coreStart: 1,
    coreEnd: 9,
    flexStart: 22,
    flexEnd: 1,
    workDays: [2, 3, 4, 5, 6],
    workDaysLabel: "Wed\u2013Sun",
    barColor: "#E05A2B",
    avatarBg: "#FDE9E1",
    avatarText: "#A13D18",
    initials: "HC",
    rationale:
      "Manila covers the overnight CET window (early morning PHT) and provides Wed\u2013Sun scheduling for full weekend coverage.",
  },
];

export const timezoneRefs: TimezoneRef[] = [
  { label: "EST : GMT-5", cetOffset: -6 },
  { label: "PST : GMT-8", cetOffset: -9 },
];

// ── Row ordering for the timeline chart ────────────────────────────
// Interleave person rows with timezone reference rows
export type TimelineRow =
  | { type: "person"; person: Person }
  | { type: "tz"; tz: TimezoneRef };

export const timelineRows: TimelineRow[] = [
  { type: "person", person: people[0] }, // Head of VIP
  { type: "person", person: people[1] }, // Host A
  { type: "tz", tz: timezoneRefs[0] }, // EST
  { type: "person", person: people[2] }, // Host B
  { type: "tz", tz: timezoneRefs[1] }, // PST
  { type: "person", person: people[3] }, // Host C
];

// ── Helpers ────────────────────────────────────────────────────────

/** CET hour at column index i (starts at 9, wraps at 24) */
export function cetHourAt(i: number): number {
  return (9 + i) % 24;
}

/** Convert a CET hour to local hour given cetOffset */
export function toLocal(cetHour: number, cetOffset: number): number {
  return (cetHour + cetOffset + 24) % 24;
}

/** Format hour as compact am/pm: 12a, 1a, ... 12p, 1p, ... 11p */
export function fmtHour(h: number): string {
  if (h === 0) return "12a";
  if (h < 12) return `${h}a`;
  if (h === 12) return "12p";
  return `${h - 12}p`;
}

/**
 * Convert a CET start/end pair into column ranges [startCol, endCol)
 * handling midnight wrapping.
 * Returns one or two ranges depending on whether the shift wraps.
 */
export function shiftToColumns(
  start: number,
  end: number
): Array<[number, number]> {
  // Convert CET hours to column indices (CET 9 = col 0)
  const startCol = (start - 9 + 24) % 24;
  const endCol = (end - 9 + 24) % 24;

  if (endCol > startCol) {
    return [[startCol, endCol]];
  }
  // Wraps around: two segments
  return [
    [startCol, 24],
    [0, endCol],
  ];
}

/** Days of the week */
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Check if a day index is a weekend */
export function isWeekend(dayIdx: number): boolean {
  return dayIdx === 5 || dayIdx === 6;
}
