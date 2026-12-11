import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="bg-hero flow-root min-h-svh overflow-clip">
      <h1 className={styles.wordmark}>
        <span className="sr-only">NITRO</span>
      </h1>
    </div>
  );
}
