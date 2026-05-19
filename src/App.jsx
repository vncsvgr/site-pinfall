import { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';
import AppRoutes from './routes/AppRoutes';
import logoImg from './assets/images/pinfall-logo-2.png';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#050508] z-[9999] flex flex-col items-center justify-center gap-6"
          >
            {/* Pulsing glowing logo */}
            <div className="relative group">
              <img 
                src={logoImg} 
                alt="Pinfall" 
                className="h-12 w-auto object-contain animate-pulse relative z-10" 
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00f0ff] to-[#b026ff] blur-xl opacity-30 rounded-full scale-110 -z-10" />
            </div>
            
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase">
                Acelerando Soluções
              </span>
            </div>

            {/* Glowing progress line */}
            <div className="w-32 h-0.5 bg-[#1f1f2e] rounded-full overflow-hidden relative">
              <motion.div 
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-r from-[#00f0ff] to-[#b026ff] shadow-[0_0_8px_#00f0ff]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative min-h-screen bg-brandBg flex flex-col justify-between overflow-hidden"
          >
            <ScrollToTop />
            
            {/* Universal Ambient Backlight Glow elements */}
            <div className="absolute top-[10%] left-[-15%] w-[40%] h-[40%] blur-light-1 rounded-full opacity-20 pointer-events-none -z-10" />
            <div className="absolute bottom-[20%] right-[-15%] w-[45%] h-[45%] blur-light-2 rounded-full opacity-20 pointer-events-none -z-10" />

            <Navbar />
            
            <main className="flex-grow">
              <AppRoutes />
            </main>
            
            <Footer />
            <FloatingWhatsApp />
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}
