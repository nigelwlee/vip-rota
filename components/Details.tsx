import { people } from "./data";
import styles from "./Details.module.css";

export default function Details() {
  return (
    <div className={styles.grid}>
      {people.map((p) => (
        <div
          key={p.id}
          className={styles.card}
          style={{ borderLeftColor: p.barColor }}
        >
          <div className={styles.name}>{p.name} — {p.location}</div>
          <div className={styles.rationale}>{p.rationale}</div>
        </div>
      ))}
    </div>
  );
}
