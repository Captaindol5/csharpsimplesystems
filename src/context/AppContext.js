import React, { createContext, useContext, useMemo, useState } from 'react';
import placeholderImage from '../assets/images/placeholder.jpg';

const AppContext = createContext();

const defaultNavbar = [
  { label: 'Link 1', url: '#link-1' },
  { label: 'Link 2', url: '#link-2' },
  { label: 'Link 3', url: '#link-3' }
];

export const AppProvider = ({ children }) => {
  const [header, setHeader] = useState({
    title: 'Dashboard Title',
    imageUrl: placeholderImage
  });
  const [navbar, setNavbar] = useState(defaultNavbar);
  const [footer, setFooter] = useState({
    email: 'contact@example.com',
    phone: '1234567890',
    address: '123 Main St'
  });

  const value = useMemo(
    () => ({ header, setHeader, navbar, setNavbar, footer, setFooter }),
    [header, navbar, footer]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
