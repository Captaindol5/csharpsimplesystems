import React from 'react';
import FileUpload from '../components/FileUpload';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  return (
    <main className="space-y-6">
      <Header />
      <Navbar />
      <FileUpload />
      <Footer />
    </main>
  );
};

export default Dashboard;
