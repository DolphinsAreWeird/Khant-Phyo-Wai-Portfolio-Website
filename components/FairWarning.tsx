import { quirks, type Quirk } from "@/content/site";
import { DolphinShape } from "./Dolphin";
import styles from "./FairWarning.module.css";

function Item({ quirk }: { quirk: Quirk }) {
  const dolphin = quirk.extra === "dolphin";
  return (
    <li className={`${styles.item} ${dolphin ? styles.dolphinRow : ""}`} tabIndex={dolphin ? 0 : undefined}>
      <h3 className={styles.title}>{quirk.title}</h3>
      <p className={styles.body}>{quirk.body}</p>
      {quirk.extra === "photo" && (
        <figure className={styles.photo}>
          <img
            src="/images/exhibit-a.webp"
            alt="Khant asleep on a railing above a mountain valley, giving a thumbs up anyway"
            width={700}
            height={933}
            loading="lazy"
          />
          <span className={styles.zzz} aria-hidden="true">
            <i>z</i>
            <i>z</i>
            <i>z</i>
          </span>
          <figcaption>Asleep. Still approving.</figcaption>
        </figure>
      )}
      {dolphin && <DolphinShape className={styles.leaper} />}
    </li>
  );
}

// Things people learn about Khant in the first week, told up front.
export function FairWarning() {
  return (
    <section id="fair-warning" className="section" aria-labelledby="fair-warning-title">
      <div className="wrap">
        <h2 id="fair-warning-title" className="section-title">
          Fair warning
        </h2>
        <p className="section-intro">Things you&apos;d find out in the first week anyway.</p>
        <ul className={styles.list}>
          {quirks.map((q) => (
            <Item key={q.title} quirk={q} />
          ))}
        </ul>
      </div>
    </section>
  );
}
