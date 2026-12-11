import type { Metadata } from "next"
import Image from "next/image"
import styles from "./neuroshiksha.module.css"

export const metadata: Metadata = {
  title: "Neuroshiksha | Children's Learning | Neurogati",
  description:
    "Discover Neuroshiksha, Neurogati's growing family of learning experiences designed around children's curiosity, imagination and exploration.",
}

export default function NeuroshikshaPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.shell} ${styles.hero}`} aria-labelledby="neuroshiksha-title">
        <div className={styles.heroCopy}>
          <p className={styles.overline}>Learning for curious minds</p>
          <h1 id="neuroshiksha-title">Neuroshiksha</h1>
          <p className={styles.heroLead}>A growing family of learning platforms for children.</p>
          <p className={styles.heroBody}>
            Neuroshiksha brings together digital learning experiences for children and the adults beside them.
            It makes room for children to explore ideas, practise at their own pace and let their imagination lead.
          </p>
          <a
            href="https://neuroshiksha.neurogati.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.openApp}
          >
            Explore Neuroshiksha
          </a>
        </div>

        <div className={styles.heroArt}>
          <Image
            src="/images/neuroshiksha-family-hero.png"
            alt="Illustration of children learning with an adult as a storybook opens into an imaginative world"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 48vw"
            className="object-cover"
          />
        </div>
      </section>

    </div>
  )
}
