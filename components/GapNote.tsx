import styles from "./GapNote.module.css";

export default function GapNote() {
  return (
    <div className={styles.box}>
      <div className={styles.label}>Coverage notes</div>
      <p>
        <strong>Mon&ndash;Tue</strong> — Host B and Host C are off. Coverage
        runs 09:00&ndash;23:00 CET (Head of VIP + Host A). Overnight gap
        (23:00&ndash;09:00 CET) is handled by the CS backstop team.
      </p>
      <p style={{ marginTop: 8 }}>
        <strong>Wed&ndash;Sun</strong> — Full 24/7 coverage across all four
        team members with overlapping flex windows to ensure smooth handoffs.
      </p>
    </div>
  );
}
