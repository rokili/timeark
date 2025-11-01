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
    return <div>Please log in first</div>;
  }

  return (
    <div className={styles.container}>
      <h1>My Albums</h1>
      
      <div className={styles.albumsHeader}>
        <button 
          className={styles.createButton}
          onClick={() => router.push('/albums/create')}
        >
          Create New Album
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : albums.length === 0 ? (
        <p>You haven't created any albums yet.</p>
      ) : (
        <div className={styles.albumsGrid}>
          {albums.map((album) => (
            <div key={album.id} className={styles.albumCard}>
              <h3>{album.title}</h3>
              <p>{album.description}</p>
              <div className={styles.albumStatus}>
                Status: {album.status}
              </div>
              {album.arweave_url && (
                <a 
                  href={album.arweave_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.viewLink}
                >
                  View Album
                </a>
              )}
              <button 
                onClick={() => router.push(`/albums/${album.id}`)}
                className={styles.editButton}
              >
                Manage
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