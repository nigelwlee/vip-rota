import styles from "./page.module.css";
import Roster from "../components/Roster";
import Timeline from "../components/Timeline";
import WeekView from "../components/WeekView";
import GapNote from "../components/GapNote";
import Details from "../components/Details";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>VIP department — 24/7 rota</h1>
        <p className={styles.subtitle}>
          Coverage model · 1 head + 3 hosts across global timezones
        </p>
      </header>

      {/* Roster cards */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Team roster</h2>
        <Roster />
      </section>

      {/* Daily shift coverage timeline */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Daily shift coverage</h2>
        <Timeline />
      </section>

      {/* Weekly work schedule */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Weekly work schedule</h2>
        <WeekView />
      </section>

      {/* Gap coverage note */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Gap coverage</h2>
        <GapNote />
      </section>

      {/* Location rationale */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Location rationale</h2>
        <Details />
      </section>
    </div>
  );
}
