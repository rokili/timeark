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

      // 创建成功后跳转到相册管理页面
      router.push('/albums');
    } catch (error) {
      console.error('Error creating album:', error);
      alert('创建相册失败: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div>请先登录</div>;
  }

  return (
    <div className={styles.container}>
      <h1>创建新相册</h1>
      
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">相册标题</label>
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
          <label htmlFor="description">相册描述</label>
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
            取消
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? '创建中...' : '创建相册'}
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