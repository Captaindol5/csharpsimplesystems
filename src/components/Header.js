import React from 'react';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const { header, setHeader } = useAppContext();

  const handleTitleChange = (e) => {
    setHeader({ ...header, title: e.target.value });
  };

  return (
    <header className="p-4">
      <input
        type="text"
        value={header.title}
        onChange={handleTitleChange}
        placeholder="Enter title"
        aria-label="Enter title"
        className="p-2 border"
      />
      {header.imageUrl && (
        <img src={header.imageUrl} alt="header" className="mt-4 w-40 h-40 object-cover" />
      )}
    </header>
  );
};

export default Header;
