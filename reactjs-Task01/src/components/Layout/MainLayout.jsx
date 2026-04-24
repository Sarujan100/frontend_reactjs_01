import React from "react";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import AnnouncementBar from "../Header/AnnouncementBar";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-white overflow-x-hidden">
      <AnnouncementBar />
      <Header />
      <main className="w-full">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;