import { openTo, profile } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import styles from "./Contact.module.css";

// Job titles read as running text: "Forward deployed engineer" becomes
// "forward deployed engineer", while "AI architect" keeps its capitals.
const inSentence = (title: string) =>
  /^[A-Z]{2}/.test(title) ? title : title[0].toLowerCase() + title.slice(1);

const list = (titles: string[]) =>
  titles.length < 2
    ? titles.join("")
    : `${titles.slice(0, -1).map(inSentence).join(", ")} or ${inSentence(titles[titles.length - 1])}`;

const main = openTo.slice(0, 5);
const also = openTo.slice(5);

export function Contact() {
  const [user, domain] = profile.email.split("@");

  return (
    <section id="contact" className={`section ${styles.contact}`} aria-labelledby="contact-title">
      <div className="wrap">
        <div className={styles.layout}>
          <div className={styles.text}>
            <h2 id="contact-title" className="section-title">
              Hire me
            </h2>
            <p className={styles.pitch}>
              I graduate in May 2027 and I&apos;m looking for work as a {list(main)}.
            </p>
            {/* Added afterwards in red pen. */}
            <p className={styles.added}>Or anything with a problem AI can fix.</p>
            <p className={styles.also}>I&apos;d also answer to {list(also)}.</p>

            <p className={styles.email}>
              <a id="contact-email" href={`mailto:${profile.email}`}>
                {/* Break before the @ on narrow screens rather than mid-word. */}
                {user}
                <wbr />@{domain}
              </a>
            </p>
            <p className={styles.elsewhere}>
              <CopyEmail email={profile.email} className={styles.copy} />
              <span>
                Also on{" "}
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                ,{" "}
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>{" "}
                and{" "}
                <a href={profile.links.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
                .
              </span>
            </p>
          </div>
          <figure className={styles.photo}>
            <img
              src="/images/me/aice-gallery.webp"
              alt="Khant in a CMKL AI and Computer Engineering t-shirt and white trousers, backpack on, smiling in a gallery aisle"
              width={720}
              height={959}
              loading="lazy"
            />
            <figcaption>Bag packed, ready when you are.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
