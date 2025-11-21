import { useState } from 'react';
import cloudinaryService from '../services/cloudinaryService';

const useImageUpload = () => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const uploadImage = async (file) => {
    setLoading(true);
    setError(null);
    try {
      const url = await cloudinaryService(file);
      setImageUrl(url);
    } catch (err) {
      console.error('Image upload failed', err);
      setError('Image upload failed');
    } finally {
      setLoading(false);
    }
  };

  return { uploadImage, loading, imageUrl, error };
};

export default useImageUpload;
