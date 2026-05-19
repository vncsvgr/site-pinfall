import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href="https://wa.me/5511999999999?text=Olá! Gostaria de fazer um orçamento com a Pinfall para um projeto."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: 1.5 
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_30px_rgba(37,211,102,0.5)] cursor-pointer group transition-shadow duration-300"
      aria-label="Fale conosco no WhatsApp"
    >
      <div className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping group-hover:animate-none" />
      
      {/* Premium WhatsApp Icon representation using Lucide MessageSquare or SVG */}
      <svg
        className="w-7 h-7 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.437.002 9.861-4.416 9.864-9.852.002-2.633-1.019-5.107-2.875-6.964C16.505 1.93 14.04 1.9 12.01 1.9c-5.441 0-9.866 4.418-9.869 9.856 0 1.637.478 3.238 1.383 4.631L2.523 21.3l4.124-1.082zM17.48 14.88c-.3-.15-1.774-.875-2.026-.967-.253-.092-.437-.137-.62.137-.183.275-.707.875-.868 1.058-.16.183-.32.206-.62.056-.3-.15-1.267-.467-2.413-1.489-.892-.796-1.494-1.78-1.67-2.086-.175-.306-.019-.471.132-.62.135-.134.301-.35.451-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.62-1.492-.85-2.042-.224-.54-.471-.466-.62-.474-.15-.008-.32-.01-.49-.01-.17 0-.45.064-.68.32-.23.256-.88.86-.88 2.1 0 1.24.9 2.44 1.025 2.61.125.17 1.77 2.7 4.29 3.79.6.26 1.07.415 1.435.53.6.19 1.15.163 1.583.098.483-.072 1.48-.602 1.688-1.185.208-.582.208-1.082.146-1.185-.062-.103-.225-.15-.525-.3z" />
      </svg>
      
      {/* Tooltip */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 transition-all duration-300 origin-right bg-brandCard border border-brandBorder px-3 py-1.5 rounded-lg text-xs font-semibold text-brandText whitespace-nowrap shadow-xl">
        Fale Conosco
      </span>
    </motion.a>
  );
}
