import { running } from "@/content/site";
import { SideNote } from "./SideNote";
import styles from "./ThisSemester.module.css";

// A hand-drawn tick, sized to overshoot its printed box like a real pen mark.
function Tick() {
  return (
    <svg className={styles.tick} viewBox="0 0 32 28" aria-hidden="true">
      <path
        d="M3 15c3 2 6 6 8 10C15 15 21 7 30 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Everything Khant is working on this semester, printed as a checklist.
export function ThisSemester() {
  const done = running.filter((p) => p.status === "Done").length;

  return (
    <section id="now" className={`section ${styles.section}`} aria-labelledby="now-title">
      <div className="wrap">
        <h2 id="now-title" className="section-title">
          This semester
        </h2>
        <div className="with-notes">
          <p className="section-intro">
            <SideNote>Yes, all at the same time.</SideNote>
            Everything on my list this semester. {done === 1 ? "One is" : `${done} are`} already ticked
            off.
          </p>
        </div>
        <ul className={styles.list}>
          {running.map((p) => {
            const isDone = p.status === "Done";
            return (
              <li key={p.name} className={isDone ? styles.done : undefined}>
                <span className={styles.box} aria-hidden="true">
                  {isDone && <Tick />}
                </span>
                <h3 className={styles.name}>
                  {isDone && <span className="visually-hidden">Done: </span>}
                  {p.name}
                </h3>
                <p className={styles.detail}>{p.detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
