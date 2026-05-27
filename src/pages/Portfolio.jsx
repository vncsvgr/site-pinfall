import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Layers, CheckCircle2, ArrowRight } from 'lucide-react';

import portfolio_adv_1 from '../assets/images/portfolio_adv_1.png';
import portfolio_adv_2 from '../assets/images/portfolio_adv_2.png';
import portfolio_dent_1 from '../assets/images/portfolio_dent_1.png';
import portfolio_est_1 from '../assets/images/portfolio_est_1.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Todos');

  const categories = ['Todos', 'Advocacia', 'Saúde & Estética'];

  const projects = [
    {
      id: 1,
      title: 'Site demonstrativo para advocacia',
      description: 'Landing page minimalista e sofisticada desenvolvida para escritórios de advocacia corporativa. Conta com agendamento direto de consultas, seções otimizadas para apresentação de especialidades e tempo de carregamento ultrarrápido.',
      category: 'Advocacia',
      tech: ['React', 'TailwindCSS', 'Framer Motion'],
      link: 'https://site-adv-1.vercel.app/',
      image: portfolio_adv_1
    },
    {
      id: 2,
      title: 'Site demonstrativo para advocacia',
      description: 'Plataforma institucional premium para advogados autônomos e consultorias jurídicas. Foco em autoridade visual, integração avançada de leads via WhatsApp e design com estética dark luxuosa de alto impacto.',
      category: 'Advocacia',
      tech: ['Vite', 'React', 'TailwindCSS'],
      link: 'https://site-adv-2.vercel.app/',
      image: portfolio_adv_2
    },
    {
      id: 3,
      title: 'Site demonstrativo para clínica odontológica',
      description: 'Solução digital completa para clínicas odontológicas modernas com foco em procedimentos estéticos. Oferece apresentação refinada de tratamentos, depoimentos interativos e painel para captação de novos pacientes.',
      category: 'Saúde & Estética',
      tech: ['React', 'TailwindCSS', 'Framer Motion'],
      link: 'https://site-dent-1.vercel.app/',
      image: portfolio_dent_1
    },
    {
      id: 4,
      title: 'Site demonstrativo para clínica de estética',
      description: 'Landing page de altíssimo padrão com design clean e cores pastéis sofisticadas. Focada na conversão de serviços de alta gama, como procedimentos dermatológicos e tratamentos faciais de luxo.',
      category: 'Saúde & Estética',
      tech: ['Vite', 'React', 'TailwindCSS'],
      link: 'https://site-est-1.vercel.app/',
      image: portfolio_est_1
    }
  ];

  const filteredProjects = activeFilter === 'Todos'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="relative w-full overflow-hidden pt-36 pb-20">
      {/* Background Decorative Neon Lights */}
      <div className="absolute top-[10%] left-[-10%] w-[45%] h-[45%] blur-light-1 rounded-full opacity-15 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[50%] h-[50%] blur-light-2 rounded-full opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Page Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
            Nosso Portfólio
          </h1>
          <p className="text-4xl md:text-5xl font-black text-brandText tracking-tight mb-6 leading-tight">
            Projetos que unem <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary">estética premium</span> e performance.
          </p>
          <p className="text-brandTextMuted text-base md:text-lg leading-relaxed">
            Explore nossa seleção de produtos digitais desenvolvidos sob medida para profissionais de alto padrão e marcas líderes de mercado. Cada projeto reflete nossa obsessão por velocidade extrema, SEO avançado e experiência de usuário de altíssimo nível.
          </p>
        </div>

        {/* Categories Filters */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-brandBorder/30 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${activeFilter === cat
                ? 'text-brandBg'
                : 'text-brandTextMuted hover:text-brandText border border-brandBorder hover:border-brandPrimary/30'
                }`}
            >
              {activeFilter === cat && (
                <motion.div
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-gradient-to-r from-brandPrimary to-brandSecondary rounded-full z-0 shadow-glow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 rounded-3xl border-brandBorder/80 flex flex-col gap-6 relative overflow-hidden transition-smooth hover:border-brandPrimary/30 hover:shadow-glow-blue group bg-brandCard/60"
              >
                {/* Visual subtle glow frame in card background */}
                <div className="absolute -inset-px bg-gradient-to-r from-brandPrimary/0 via-brandPrimary/0 to-brandSecondary/0 group-hover:from-brandPrimary/10 group-hover:to-brandSecondary/10 rounded-3xl -z-10 transition-all duration-500" />

                {/* Project Image Panel */}
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-brandCard border border-brandBorder/60">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brandBg/25 group-hover:bg-brandBg/0 transition-colors duration-500" />

                  {/* Category Tag overlay on image */}
                  <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide bg-brandBg/80 backdrop-blur-md border border-brandBorder/80 text-brandPrimary shadow-lg">
                    {project.category}
                  </span>
                </div>

                {/* Project Info */}
                <div className="flex flex-col gap-4 flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-brandBorder/30 text-brandTextMuted border border-brandBorder/40">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-black text-brandText group-hover:text-brandPrimary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-brandTextMuted text-sm leading-relaxed flex-grow">
                    {project.description}
                  </p>
                </div>

                {/* Card CTA Footer */}
                <div className="border-t border-brandBorder/40 pt-4 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-brandTextMuted flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brandPrimary" />
                    Otimizado para SEO & Conversão
                  </span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brandBorder/60 hover:bg-gradient-to-r hover:from-brandPrimary hover:to-brandSecondary text-xs font-bold text-brandText hover:text-brandBg transition-all duration-300 group/btn shadow-[0_0_10px_rgba(0,200,255,0.02)]"
                  >
                    Visitar Website
                    <ExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA section */}
        <section className="glass-card rounded-3xl p-8 md:p-12 mt-24 border-brandBorder/50 shadow-2xl relative overflow-hidden bg-gradient-to-r from-brandCard via-brandBg/30 to-brandCard">
          <div className="absolute inset-0 bg-gradient-to-tr from-brandPrimary/5 to-brandSecondary/5 blur-3xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
            <div className="max-w-2xl text-left">
              <h3 className="text-2xl sm:text-3xl font-black text-brandText mb-4">
                Quer um website exclusivo de altíssimo nível?
              </h3>
              <p className="text-brandTextMuted text-sm leading-relaxed">
                Nós transformamos suas ideias em experiências digitais impressionantes de alta conversão. Vamos planejar e desenvolver a presença digital ideal para o seu negócio.
              </p>
            </div>
            <a
              href="/contato"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-brandPrimary to-brandSecondary text-sm font-black text-brandBg shadow-glow-combined hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 group/cta"
            >
              Fazer Orçamento
              <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
