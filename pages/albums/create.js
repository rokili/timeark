import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../lib/supabase';
import styles from '../../styles/CreateAlbum.module.css';

export default function CreateAlbum({ user }) {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('albums')
        .insert([
          {
            customer_id: user.id,
            title: title,
            description: description,
            status: 'draft',
            created_at: new Date(),
            updated_at: new Date()
          }
        ]);

      if (error) throw error;

      // Redirect to albums page after successful creation
      router.push('/albums');
    } catch (error) {
      console.error('Error creating album:', error);
      alert('Failed to create album: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div>Please log in first</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Create New Album</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Album Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Album Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
          />
        </div>

        <div className={styles.formActions}>
          <button 
            type="button" 
            onClick={() => router.push('/albums')}
            className={styles.cancelButton}
          >
            Cancel
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? 'Creating...' : 'Create Album'}
          </button>
        </div>
      </form>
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