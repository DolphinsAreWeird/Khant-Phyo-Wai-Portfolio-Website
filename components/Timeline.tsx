import { milestones } from "@/content/site";
import { SideNote } from "./SideNote";
import styles from "./Timeline.module.css";

// Newest first, with each year printed once in the left margin.
export function Timeline() {
  return (
    <section id="so-far" className="section" aria-labelledby="so-far-title">
      <div className="wrap">
        <h2 id="so-far-title" className="section-title">
          So far
        </h2>
        <div className="with-notes">
          <p className="section-intro">
            <SideNote>Next stop: graduation, May 2027.</SideNote>
            From Yangon to Bangkok, newest first.
          </p>
        </div>
        <ol className={styles.list}>
          {milestones.map((m, i) => {
            const newYear = i === 0 || milestones[i - 1].year !== m.year;
            return (
              <li key={`${m.year}-${m.title}`} className={`${styles.entry} ${newYear ? styles.newYear : ""}`}>
                <p className={styles.year} aria-hidden={!newYear}>
                  {newYear ? m.year : ""}
                </p>
                <div className={styles.body}>
                  <h3 className={styles.title}>{m.title}</h3>
                  <p className={styles.org}>
                    {m.org}
                    <span className={styles.when}>{m.when}</span>
                  </p>
                  {m.notes.map((n) => (
                    <p key={n} className={styles.note}>
                      {n}
                    </p>
                  ))}
                </div>
                {m.photo && (
                  <img
                    className={styles.photo}
                    src={m.photo.src}
                    alt={m.photo.alt}
                    width={m.photo.width}
                    height={m.photo.height}
                    loading="lazy"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
