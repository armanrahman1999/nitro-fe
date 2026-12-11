import Image from "next/image";
import styles from "./product-lineup.module.css";

const products = [
  { name: "Nitro CNG", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-cng.png", size: "small" },
  { name: "Nitro Red", cost: 11, attribute: "High Intensity", image: "/hero/nitro-red.png", size: "medium" },
  { name: "Nitro Green", cost: 12, attribute: "High Intensity", image: "/hero/nitro-green.png", size: "large" },
  { name: "Nitro Sky", cost: 11, attribute: "High Intensity", image: "/hero/nitro-sky.png", size: "medium" },
  { name: "Nitro Blue", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-blue.png", size: "small" },
] as const;

const imageSizes = {
  small: "(max-width: 767px) 116px, (max-width: 1920px) 12.25vw, 235px",
  medium: "(max-width: 767px) 138px, (max-width: 1920px) 14.5vw, 278px",
  large: "(max-width: 767px) 165px, (max-width: 1920px) 17.1vw, 327px",
};

export function ProductLineup() {
  return (
    <section className={styles.section} aria-labelledby="lineup-title">
      <h2 id="lineup-title" className="sr-only">NITRO energy drinks</h2>
      <ul className={styles.lineup}>
        {products.map(({ name, cost, attribute, image, size }) => (
          <li key={name} className={`${styles.product} ${styles[size]}`}>
            <div className={styles.can}>
              <div className={styles.imageFrame}>
                <Image src={image} alt="" fill sizes={imageSizes[size]} />
              </div>
            </div>
            <h3>{name}</h3>
            <p className={styles.attribute}>{attribute}</p>
            <p className={styles.cost}>{cost.toFixed(2)} $</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
