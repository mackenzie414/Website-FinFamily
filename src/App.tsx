import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import FeaturesPage from "./pages/FeaturesPage";
import AboutPage from "./pages/AboutPage";
import HelpPage from "./pages/HelpPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import DeleteAccountPage from "./pages/DeleteAccountPage";
import ChatWidget from "./components/ChatWidget";



function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fitur" element={<FeaturesPage />} />
        <Route path="/cara-kerja" element={<HowItWorksPage />} />
        <Route path="/tentang" element={<AboutPage />} />
        <Route path="/bantuan" element={<HelpPage />} />
        <Route path="/kebijakan-privasi" element={<PrivacyPage />} />
        <Route path="/syarat-ketentuan" element={<TermsPage />} />
        <Route path="/hapus-akun" element={<DeleteAccountPage />} />
      </Routes>
      <Footer />
      <ChatWidget />
    </BrowserRouter>
  );
}