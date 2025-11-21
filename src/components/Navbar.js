import React from 'react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { navbar, setNavbar } = useAppContext();

  const handleLinkChange = (index, e) => {
    const newNavbar = [...navbar];
    newNavbar[index] = { ...newNavbar[index], [e.target.name]: e.target.value };
    setNavbar(newNavbar);
  };

  return (
    <nav className="flex space-x-4 p-4" aria-label="Navigation">
      {navbar.map((link, index) => (
        <div key={link.url || index} className="flex flex-col space-y-2">
          <input
            type="text"
            name="label"
            value={link.label}
            onChange={(e) => handleLinkChange(index, e)}
            className="p-2 border"
            aria-label={`Label ${index + 1}`}
          />
          <input
            type="text"
            name="url"
            value={link.url}
            onChange={(e) => handleLinkChange(index, e)}
            className="p-2 border"
            aria-label={`Url ${index + 1}`}
          />
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
