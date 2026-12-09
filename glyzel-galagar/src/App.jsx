import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Header, Footer } from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetailPage from "./pages/ProjectDetail.jsx";

export default function App() {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>
      <Footer />
    </>
  );
}
