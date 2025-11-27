import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import ComparisonTable from './components/ComparisonTable';
import Roadmap from './components/Roadmap';
import MyWeapon from './components/MyWeapon';
import LanguageToggle from './components/LanguageToggle';
import Dashboard from './components/Dashboard';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { translations } from './data/translations';

const Footer = () => {
  const { language } = useLanguage();
  return (
    <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/10">
      <p>{translations[language].footer}</p>
    </footer>
  );
};

const Home = () => (
  <>
    <LanguageToggle />
    <main className="relative z-0">
      <Hero />
      <ComparisonTable />
      <Roadmap />
      <MyWeapon />
      <Footer />
    </main>
  </>
);

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-premium-dark text-white selection:bg-hana-green selection:text-white">
          <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none z-50"></div>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
