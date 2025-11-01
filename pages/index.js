import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>TimeArk - 永久照片存储</title>
        <meta name="description" content="为您的珍贵回忆提供永久存储解决方案" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          欢迎使用 <a href="https://timeark.io">TimeArk</a>
        </h1>

        <p className={styles.description}>
          为您的珍贵回忆提供永久存储解决方案
        </p>

        <div className={styles.grid}>
          <a href="/albums" className={styles.card}>
            <h2>我的相册 &rarr;</h2>
            <p>查看和管理您的相册</p>
          </a>

          <a href="/create-album" className={styles.card}>
            <h2>创建相册 &rarr;</h2>
            <p>创建新的相册并上传照片</p>
          </a>

          <a href="/account" className={styles.card}>
            <h2>账户设置 &rarr;</h2>
            <p>管理您的账户信息和订阅</p>
          </a>

          <a href="/pricing" className={styles.card}>
            <h2>价格方案 &rarr;</h2>
            <p>查看我们的存储方案</p>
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