import React, { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import GlobalSearchModal from './components/GlobalSearchModal.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ActivitiesPage from './pages/ActivitiesPage.jsx';
import HobbiesPage from './pages/HobbiesPage.jsx';
import HobbiesTTPage from './pages/HobbiesTTPage.jsx';
import HobbiesAcaPage from './pages/HobbiesAcaPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

function AppShell() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const isHome = location.pathname === '/';
  const isHobbiesHub = location.pathname === '/hobbies';

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ScrollToTop />
      {!isHome && <Navbar onOpenSearch={() => setSearchOpen(true)} />}

      <div className={isHome ? '' : 'page-with-navbar'}>
        <div className={isHome ? '' : 'page-main'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={<HomePage onOpenSearch={() => setSearchOpen(true)} />}
                />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/hobbies" element={<HobbiesPage />} />
                <Route path="/hobbies/table-tennis" element={<HobbiesTTPage />} />
                <Route path="/hobbies/academic" element={<HobbiesAcaPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>

        {!isHome && !isHobbiesHub && <Footer />}
      </div>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <AppShell />
      </HashRouter>
    </MotionConfig>
  );
}
