import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LiveMapPage from './pages/LiveMapPage';
import PredictionsPage from './pages/PredictionsPage';
import { AnimatePresence, motion } from 'framer-motion';

const PageLayout = ({ children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageLayout><HomePage /></PageLayout>} />
                <Route path="/map" element={<PageLayout><LiveMapPage /></PageLayout>} />
                <Route path="/predictions" element={<PageLayout><PredictionsPage /></PageLayout>} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;