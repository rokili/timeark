import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabase';
import styles from '../../styles/Albums.module.css';

export default function Albums({ user }) {
  const router = useRouter();
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    fetchAlbums();
  }, [user]);

  async function fetchAlbums() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('albums')
        .select('*')
        .eq('customer_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAlbums(data || []);
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return <div>请先登录</div>;
  }

  return (
    <div className={styles.container}>
      <h1>我的相册</h1>
      
      <div className={styles.albumsHeader}>
        <button 
          className={styles.createButton}
          onClick={() => router.push('/albums/create')}
        >
          创建新相册
        </button>
      </div>

      {loading ? (
        <p>加载中...</p>
      ) : albums.length === 0 ? (
        <p>您还没有创建任何相册。</p>
      ) : (
        <div className={styles.albumsGrid}>
          {albums.map((album) => (
            <div key={album.id} className={styles.albumCard}>
              <h3>{album.title}</h3>
              <p>{album.description}</p>
              <div className={styles.albumStatus}>
                状态: {album.status}
              </div>
              {album.arweave_url && (
                <a 
                  href={album.arweave_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.viewLink}
                >
                  查看相册
                </a>
              )}
              <button 
                onClick={() => router.push(`/albums/${album.id}`)}
                className={styles.editButton}
              >
                管理
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const { user } = await supabase.auth.getUser();
  
  return {
    props: {
      user: user || null
    }
  };
}