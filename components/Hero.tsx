import { profile } from "@/content/site";
import styles from "./Hero.module.css";

// The opening line arrives already corrected: Khant's red pen strikes the
// word most people jump to and writes in the one he starts from.
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-name">
      <div className="wrap">
        <h1 id="hero-name" className={styles.name}>
          Khant Phyo Wai
        </h1>
        <div className={styles.grid}>
          <figure className={styles.photo}>
            <img
              src="/images/me/portrait-museum.webp"
              alt="Khant smiling in a white spiral gallery, wearing a corduroy shirt"
              width={820}
              height={1092}
              fetchPriority="high"
            />
          </figure>
          <div className={styles.copy}>
            <p className={styles.lede}>
              I find the{" "}
              <span className={styles.edit}>
                <span className={styles.struck} aria-hidden="true">
                  solution
                </span>
                <span className={styles.insert}>problem</span>
              </span>{" "}
              worth solving, work out the tech and the money behind the fix, then get a team to
              build it.
            </p>
            <p className={styles.sub}>
              Co-founder and CFO at Sonar AI. Final-year AI and computer engineering student at CMKL.
              Open to forward deployed engineer and system architect jobs from 2027, and{" "}
              <a href="#contact">plenty more</a>.
            </p>
            <div className={styles.actions}>
              <a className="button button-solid" href="#work">
                See the work
              </a>
              <a className="button" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
            <a className={styles.latest} href="#argus">
              Latest: 1st place at SKY Innovation Spark 2026
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
