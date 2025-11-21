import React from 'react';
import useImageUpload from '../hooks/useImageUpload';

const FileUpload = () => {
  const { uploadImage, loading, imageUrl, error } = useImageUpload();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadImage(file);
    }
  };

  return (
    <div className="p-4 flex flex-col space-y-2">
      <label htmlFor="file-upload">Upload Image</label>
      <input id="file-upload" type="file" onChange={handleFileChange} />
      {loading && <p>Uploading...</p>}
      {error && <p role="alert">{error}</p>}
      {imageUrl && <img src={imageUrl} alt="Uploaded" className="w-40 h-40 object-cover" />}
    </div>
  );
};

export default FileUpload;
