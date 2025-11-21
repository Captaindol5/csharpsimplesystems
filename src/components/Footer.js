import React from 'react';
import { useAppContext } from '../context/AppContext';

const Footer = () => {
  const { footer, setFooter } = useAppContext();

  const handleFooterChange = (e) => {
    const { name, value } = e.target;
    setFooter({ ...footer, [name]: value });
  };

  return (
    <footer className="p-4 flex flex-col space-y-2">
      <input
        type="email"
        name="email"
        value={footer.email}
        onChange={handleFooterChange}
        placeholder="Email"
        className="p-2 border"
        aria-label="Email"
      />
      <input
        type="tel"
        name="phone"
        value={footer.phone}
        onChange={handleFooterChange}
        placeholder="Phone"
        className="p-2 border"
        aria-label="Phone"
      />
      <input
        type="text"
        name="address"
        value={footer.address}
        onChange={handleFooterChange}
        placeholder="Address"
        className="p-2 border"
        aria-label="Address"
      />
    </footer>
  );
};

export default Footer;
