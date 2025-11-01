import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabase';
import styles from '../../styles/AlbumDetail.module.css';

export default function AlbumDetail({ user }) {
  const router = useRouter();
  const { id } = router.query;
  const [album, setAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id || !user) return;
    
    fetchAlbumDetails();
  }, [id, user]);

  async function fetchAlbumDetails() {
    try {
      setLoading(true);
      
      // Get album details
      const { data: albumData, error: albumError } = await supabase
        .from('albums')
        .select('*')
        .eq('id', id)
        .single();

      if (albumError) throw albumError;
      setAlbum(albumData);

      // Get photos in the album
      const { data: photosData, error: photosError } = await supabase
        .from('album_photos')
        .select(`
          *,
          photos (
            original_url,
            thumbnail_url,
            filename
          )
        `)
        .eq('album_id', id)
        .order('order', { ascending: true });

      if (photosError) throw photosError;
      setPhotos(photosData || []);
    } catch (error) {
      console.error('Error fetching album details:', error);
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return <div>Please log in first</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!album) {
    return <div>Album not found</div>;
  }

  return (
    <div className={styles.container}>
      <h1>{album.title}</h1>
      <p>{album.description}</p>
      
      <div className={styles.albumInfo}>
        <div>Status: {album.status}</div>
        {album.arweave_url && (
          <div>
            <a href={album.arweave_url} target="_blank" rel="noopener noreferrer">
              View Permanent Album Page
            </a>
          </div>
        )}
      </div>

      <div className={styles.actions}>
        {album.status === 'draft' && (
          <button 
            onClick={() => router.push(`/albums/${id}/upload`)}
            className={styles.actionButton}
          >
            Upload Photos
          </button>
        )}
        
        {album.status === 'uploaded' && (
          <button 
            onClick={() => publishAlbum()}
            className={styles.actionButton}
          >
            Publish Album
          </button>
        )}
        
        <button 
          onClick={() => router.push('/albums')}
          className={styles.backButton}
        >
          Back to Albums
        </button>
      </div>

      {photos.length > 0 && (
        <div className={styles.photosGrid}>
          {photos.map((item) => (
            <div key={item.id} className={styles.photoCard}>
              {item.photos?.thumbnail_url ? (
                <img 
                  src={item.photos.thumbnail_url} 
                  alt={item.photos.filename}
                  className={styles.thumbnail}
                />
              ) : (
                <div className={styles.placeholder}>Photo Thumbnail</div>
              )}
              <div className={styles.photoInfo}>
                {item.photos?.filename}
              </div>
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