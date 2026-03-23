import { people } from "./data";
import styles from "./Roster.module.css";

export default function Roster() {
  return (
    <div className={styles.grid}>
      {people.map((p) => (
        <div key={p.id} className={styles.card}>
          <div
            className={styles.avatar}
            style={{ background: p.avatarBg, color: p.avatarText }}
          >
            {p.initials}
          </div>
          <div className={styles.info}>
            <div className={styles.name}>{p.name}</div>
            <div className={styles.role}>{p.role}</div>
            <div className={styles.location}>{p.location}</div>
            <div className={styles.meta}>
              <span>{p.timezoneLabel}</span>
              <span className={styles.separator}>·</span>
              <span>{p.workDaysLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
