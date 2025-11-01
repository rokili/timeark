import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>TimeArk - Permanent Photo Storage</title>
        <meta name="description" content="Permanent storage solution for your precious memories" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to <a href="https://timeark.io">TimeArk</a>
        </h1>

        <p className={styles.description}>
          Permanent storage solution for your precious memories
        </p>

        <div className={styles.grid}>
          <a href="/albums" className={styles.card}>
            <h2>My Albums &rarr;</h2>
            <p>View and manage your albums</p>
          </a>

          <a href="/create-album" className={styles.card}>
            <h2>Create Album &rarr;</h2>
            <p>Create a new album and upload photos</p>
          </a>

          <a href="/account" className={styles.card}>
            <h2>Account Settings &rarr;</h2>
            <p>Manage your account information and subscriptions</p>
          </a>

          <a href="/pricing" className={styles.card}>
            <h2>Pricing &rarr;</h2>
            <p>View our storage plans</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://datagravity.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by DataGravity
        </a>
      </footer>
    </div>
  );
}