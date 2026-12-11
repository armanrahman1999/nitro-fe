import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="bg-hero flow-root min-h-svh overflow-clip">
      <div className={styles.artwork}>
        <h1 className={styles.wordmark}>
          <span className="sr-only">NITRO</span>
        </h1>
        <Image
          className={styles.can}
          src="/hero/Can.png"
          alt="Black NITRO energy drink can with a neon lime lightning bolt"
          width={1090}
          height={433}
          sizes="(min-width: 1920px) 1090px, 57vw"
          preload
        />
      </div>
    </div>
  );
}
