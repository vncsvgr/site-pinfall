import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import logoImg from '../assets/images/pinfall-logo-2.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ), 
      href: 'https://instagram.com', 
      label: 'Instagram' 
    },
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ), 
      href: 'https://linkedin.com', 
      label: 'LinkedIn' 
    },
    { 
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
        </svg>
      ), 
      href: 'https://github.com', 
      label: 'GitHub' 
    },
  ];

  return (
    <footer className="relative bg-brandBg border-t border-brandBorder/50 overflow-hidden pt-20 pb-8">
      {/* Glow shapes for ambient background */}
      <div className="absolute right-0 bottom-0 w-80 h-80 blur-light-2 rounded-full opacity-30 pointer-events-none -z-10" />
      <div className="absolute left-1/4 bottom-0 w-96 h-96 blur-light-1 rounded-full opacity-20 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Final CTA Box */}
        <div className="relative glass-card rounded-3xl p-8 md:p-12 mb-16 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 border-brandPrimary/10 shadow-[0_0_50px_rgba(0,240,255,0.02)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-brandPrimary/10 to-brandSecondary/10 blur-3xl -z-10 rounded-full" />
          <div>
            <h3 className="text-2xl md:text-3xl font-black text-brandText mb-2">
              Vamos transformar sua presença digital?
            </h3>
            <p className="text-brandTextMuted max-w-xl text-sm md:text-base">
              Fale com um especialista hoje mesmo e descubra como podemos acelerar o crescimento do seu negócio.
            </p>
          </div>
          <Link
            to="/contato"
            className="self-start md:self-auto inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-brandPrimary to-brandSecondary font-bold text-brandBg hover:opacity-90 transition-all duration-300 shadow-glow-combined hover:scale-[1.02]"
          >
            Entrar em contato
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <img 
                src={logoImg} 
                alt="Pinfall" 
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </Link>
            <p className="text-brandTextMuted text-sm leading-relaxed mb-6">
              Desenvolvemos sites de alto desempenho, sistemas web sob medida e automações inteligentes para destacar sua empresa no mercado digital.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-brandTextMuted hover:text-brandPrimary hover:border-brandPrimary/30 transition-smooth"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-bold text-brandText mb-6 tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary w-fit">
              Links Rápidos
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <Link to="/" className="text-brandTextMuted hover:text-brandPrimary text-sm transition-colors">
                  Página Inicial
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="text-brandTextMuted hover:text-brandPrimary text-sm transition-colors">
                  Sobre a Agência
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="text-brandTextMuted hover:text-brandPrimary text-sm transition-colors">
                  Nossos Serviços
                </Link>
              </li>
              <li>
                <Link to="/contato" className="text-brandTextMuted hover:text-brandPrimary text-sm transition-colors">
                  Contato / Orçamento
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-base font-bold text-brandText mb-6 tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary w-fit">
              Serviços
            </h4>
            <ul className="flex flex-col gap-4 text-brandTextMuted text-sm">
              <li>Sites Institucionais</li>
              <li>Sistemas Web & ERPs</li>
              <li>Landing Pages de Alta Conversão</li>
              <li>Automações de WhatsApp</li>
              <li>SEO & Otimização de Performance</li>
              <li>Integrações de Sistemas</li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-base font-bold text-brandText mb-6 tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary w-fit">
              Contato
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brandPrimary shrink-0 mt-0.5" />
                <span className="text-brandTextMuted text-sm leading-relaxed">
                  Av. Paulista, 1000 - Bela Vista, São Paulo - SP
                </span>
              </li>
              <li>
                <a href="mailto:contato@pinfall.com.br" className="flex items-center gap-3 text-brandTextMuted hover:text-brandPrimary text-sm transition-colors group">
                  <Mail className="w-5 h-5 text-brandPrimary shrink-0 group-hover:scale-105 transition-transform" />
                  contato@pinfall.com.br
                </a>
              </li>
              <li>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-brandTextMuted hover:text-brandPrimary text-sm transition-colors group">
                  <Phone className="w-5 h-5 text-brandPrimary shrink-0 group-hover:scale-105 transition-transform" />
                  (11) 99999-9999
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-brandBorder/50 w-full mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brandTextMuted text-xs text-center md:text-left">
            &copy; {currentYear} Pinfall. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <span className="text-brandTextMuted text-xs hover:text-brandPrimary cursor-pointer transition-colors">
              Políticas de Privacidade
            </span>
            <span className="text-brandTextMuted text-xs hover:text-brandPrimary cursor-pointer transition-colors">
              Termos de Uso
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
