import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../../../lib/supabase';
import { uploadToArweave } from '../../../lib/datagravity';
import styles from '../../../styles/Upload.module.css';

export default function UploadPhotos({ user }) {
  const router = useRouter();
  const { id } = router.query;
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert('请先选择照片');
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      // 逐个上传文件
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // 读取文件数据
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        // 上传到 Arweave
        const result = await uploadToArweave(buffer, user.id, file.name);
        
        if (result.success) {
          // 保存照片记录到数据库
          const { data: photoData, error: photoError } = await supabase
            .from('photos')
            .insert([
              {
                original_url: result.url,
                filename: file.name,
                size: file.size,
                created_at: new Date()
              }
            ]);

          if (photoError) throw photoError;

          // 关联照片到相册
          const { error: albumPhotoError } = await supabase
            .from('album_photos')
            .insert([
              {
                album_id: id,
                photo_id: photoData[0].id,
                order: i,
                created_at: new Date()
              }
            ]);

          if (albumPhotoError) throw albumPhotoError;

          // 更新进度
          setProgress(Math.round(((i + 1) / files.length) * 100));
        }
      }

      // 更新相册状态为已上传
      await supabase
        .from('albums')
        .update({ 
          status: 'uploaded',
          updated_at: new Date()
        })
        .eq('id', id);

      alert('照片上传成功！');
      router.push(`/albums/${id}`);
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('上传失败: ' + error.message);
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  if (!user) {
    return <div>请先登录</div>;
  }

  if (!id) {
    return <div>相册ID无效</div>;
  }

  return (
    <div className={styles.container}>
      <h1>上传照片到相册</h1>
      
      <div className={styles.uploadArea}>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          multiple
          accept="image/*"
          className={styles.fileInput}
        />
        
        <button 
          onClick={() => fileInputRef.current.click()}
          className={styles.browseButton}
        >
          选择照片
        </button>
      </div>

      {files.length > 0 && (
        <div className={styles.fileList}>
          <h3>已选择 {files.length} 张照片:</h3>
          <ul>
            {files.map((file, index) => (
              <li key={index} className={styles.fileItem}>
                <span>{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                <button 
                  onClick={() => handleRemoveFile(index)}
                  className={styles.removeButton}
                >
                  移除
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {uploading && (
        <div className={styles.progress}>
          <p>上传中... {progress}%</p>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressFill} 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      <div className={styles.actions}>
        <button 
          onClick={() => router.push(`/albums/${id}`)}
          className={styles.cancelButton}
          disabled={uploading}
        >
          取消
        </button>
        <button 
          onClick={handleUpload}
          disabled={uploading || files.length === 0}
          className={styles.uploadButton}
        >
          {uploading ? '上传中...' : '开始上传'}
        </button>
      </div>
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