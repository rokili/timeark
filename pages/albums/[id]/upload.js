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
      alert('Please select photos first');
      return;
    }

    setUploading(true);
    setProgress(0);

    try {
      // Upload files one by one
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Read file data
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        
        // Upload to Arweave
        const result = await uploadToArweave(buffer, user.id, file.name);
        
        if (result.success) {
          // Save photo record to database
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

          // Link photo to album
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

          // Update progress
          setProgress(Math.round(((i + 1) / files.length) * 100));
        }
      }

      // Update album status to uploaded
      await supabase
        .from('albums')
        .update({ 
          status: 'uploaded',
          updated_at: new Date()
        })
        .eq('id', id);

      alert('Photos uploaded successfully!');
      router.push(`/albums/${id}`);
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('Upload failed: ' + error.message);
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
    return <div>Please log in first</div>;
  }

  if (!id) {
    return <div>Invalid album ID</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Upload Photos to Album</h1>
      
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
          Select Photos
        </button>
      </div>

      {files.length > 0 && (
        <div className={styles.fileList}>
          <h3>Selected {files.length} photos:</h3>
          <ul>
            {files.map((file, index) => (
              <li key={index} className={styles.fileItem}>
                <span>{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                <button 
                  onClick={() => handleRemoveFile(index)}
                  className={styles.removeButton}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {uploading && (
        <div className={styles.progress}>
          <p>Uploading... {progress}%</p>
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
          Cancel
        </button>
        <button 
          onClick={handleUpload}
          disabled={uploading || files.length === 0}
          className={styles.uploadButton}
        >
          {uploading ? 'Uploading...' : 'Start Upload'}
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