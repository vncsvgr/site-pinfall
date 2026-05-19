import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Globe, Cpu, Sparkles, Search, Link2, MessageSquare, 
  ArrowRight, ShieldCheck, Zap, HeartHandshake, Eye, 
  Smartphone, Award, CheckCircle2 
} from 'lucide-react';
import dashboardHeroImg from '../assets/images/dashboard_hero.png';
import abstractHeroBgImg from '../assets/images/abstract_hero_bg.png';
import portfolioNexusImg from '../assets/images/portfolio_nexus.png';
import portfolioApexImg from '../assets/images/portfolio_apex.png';

// Motion animation presets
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
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  const featuredServices = [
    {
      icon: <Globe className="w-8 h-8 text-brandPrimary" />,
      title: 'Desenvolvimento de Sites',
      description: 'Criação de sites institucionais modernos, rápidos e focados em gerar autoridade e resultados para o seu negócio.'
    },
    {
      icon: <Cpu className="w-8 h-8 text-brandSecondary" />,
      title: 'Sistemas Web & ERPs',
      description: 'Sistemas robustos de gestão, portais e dashboards personalizados para otimizar os processos da sua empresa.'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-brandPrimary" />,
      title: 'Landing Pages',
      description: 'Páginas de vendas de alto desempenho e conversão, projetadas para transformar visitantes em clientes reais.'
    },
    {
      icon: <Search className="w-8 h-8 text-brandSecondary" />,
      title: 'SEO Profissional',
      description: 'Otimização completa para buscadores, elevando a visibilidade orgânica do seu site nas primeiras páginas do Google.'
    },
    {
      icon: <Link2 className="w-8 h-8 text-brandPrimary" />,
      title: 'Integrações robustas',
      description: 'Conectamos suas ferramentas favoritas, CRMs, gateways de pagamento e plataformas para rodar em harmonia.'
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-brandSecondary" />,
      title: 'Automações de WhatsApp',
      description: 'Criação de fluxos e chatbots inteligentes no WhatsApp para automatizar atendimentos e aumentar as vendas.'
    }
  ];

  const differentials = [
    {
      icon: <Sparkles className="w-6 h-6 text-brandPrimary" />,
      title: 'Design Premium e Moderno',
      description: 'Interfaces ultra modernas alinhadas com as tendências globais de design de startups SaaS.'
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-brandSecondary" />,
      title: 'Atendimento Personalizado',
      description: 'Projetos sob medida. Entendemos a fundo a sua necessidade para criar a solução ideal.'
    },
    {
      icon: <Zap className="w-6 h-6 text-brandPrimary" />,
      title: 'Performance & Velocidade',
      description: 'Páginas que carregam instantaneamente, melhorando a experiência do usuário e conversões.'
    },
    {
      icon: <Search className="w-6 h-6 text-brandSecondary" />,
      title: 'SEO Otimizado de Raiz',
      description: 'Código semântico estruturado para garantir a melhor leitura possível pelos mecanismos de busca.'
    },
    {
      icon: <Smartphone className="w-6 h-6 text-brandPrimary" />,
      title: 'Responsividade Total',
      description: 'Layouts perfeitamente adaptados para qualquer tela: smartphones, tablets e desktops.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brandSecondary" />,
      title: 'Tecnologia de Ponta',
      description: 'Desenvolvimento ágil utilizando React, Next.js, TailwindCSS e as ferramentas mais estáveis.'
    }
  ];

  const portfolioItems = [
    {
      image: portfolioNexusImg,
      title: 'Nexus ERP corporativo',
      category: 'Sistemas Web',
      desc: 'Plataforma integrada de gestão financeira e operacional.'
    },
    {
      image: portfolioApexImg,
      title: 'Apex Landing Page',
      category: 'Landing Pages',
      desc: 'Página de vendas premium para uma startup de IA.'
    },
    {
      image: 'gradient-pulse', // Fictitious item with custom CSS
      title: 'Pulse Mobile App',
      category: 'Sistemas / Mobile',
      desc: 'Painel e app híbrido para gestão de faturamento instantâneo.',
      gradientClass: 'from-brandSecondary/25 to-brandPrimary/25'
    },
    {
      image: 'gradient-zenith', // Fictitious item with custom CSS
      title: 'Zenith Negócios',
      category: 'Sites Institucionais',
      desc: 'Site institucional completo com blog para agência financeira.',
      gradientClass: 'from-brandPrimary/25 to-brandSecondary/25'
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Planejamento e Imersão',
      desc: 'Mapeamos suas necessidades, analisamos seus concorrentes e definimos a arquitetura ideal do seu projeto.'
    },
    {
      step: '02',
      title: 'Design de Interface (UX/UI)',
      desc: 'Criamos telas prototipadas modernas, focadas na usabilidade, estética premium e experiência fluida do usuário.'
    },
    {
      step: '03',
      title: 'Desenvolvimento Limpo',
      desc: 'Codificamos a interface com tecnologias robustas, focando em performance, carregamento veloz e adaptabilidade.'
    },
    {
      step: '04',
      title: 'Testes e Entrega',
      desc: 'Realizamos auditorias de velocidade (Lighthouse), segurança e compatibilidade mobile antes do lançamento oficial.'
    },
    {
      step: '05',
      title: 'Suporte e Evolução',
      desc: 'Monitoramos o desempenho do sistema e fornecemos suporte contínuo para atualizações e novas funcionalidades.'
    }
  ];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Background Decorative Blur Lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] blur-light-1 rounded-full opacity-30 pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] blur-light-2 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute bottom-[30%] left-[-10%] w-[60%] h-[60%] blur-light-1 rounded-full opacity-15 pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
        {/* Background Image Banner */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none overflow-hidden">
          <motion.img 
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 0.35 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            src={abstractHeroBgImg} 
            alt="Pinfall High-Tech Abstract Background Banner" 
            className="w-full h-full object-cover object-center"
          />
          {/* Elegant premium overlay layers to guarantee readability and high tech aesthetics */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/85 via-[#050508]/75 to-[#050508] backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050508_90%)] opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-tr from-brandPrimary/10 via-transparent to-brandSecondary/10 opacity-50" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-8 flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brandCard/80 border border-brandBorder/80 shadow-lg backdrop-blur-md"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-brandPrimary animate-pulse" />
            <span className="text-xs md:text-sm font-bold text-brandTextMuted tracking-wider uppercase">
              Aceleradora de Resultados Digitais
            </span>
          </motion.div>
          
          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-sans leading-[1.1] tracking-tight max-w-4xl"
          >
            Soluções digitais <br className="hidden sm:inline" />
            que <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary text-shadow-glow animate-pulse-slow">elevam</span> sua empresa
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-brandTextMuted text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl"
          >
            Desenvolvemos sites de altíssima performance, landing pages de alta conversão, ERPs sob medida e automações de processos digitais focados na máxima eficiência e autoridade no mercado.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mt-2"
          >
            <Link 
              to="/contato" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-brandPrimary to-brandSecondary font-bold text-brandBg text-center shadow-glow-combined hover:scale-[1.02] hover:opacity-95 transition-all duration-300"
            >
              Solicitar orçamento
            </Link>
            <Link 
              to="/servicos" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-card hover:bg-brandCardHover font-semibold text-brandText transition-all duration-300 border-brandBorderHover"
            >
              Conhecer serviços
              <ArrowRight className="w-4 h-4 text-brandPrimary" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVIÇOS EM DESTAQUE */}
      <section className="py-24 relative border-t border-brandBorder/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
              Nossas Especialidades
            </h2>
            <p className="text-3xl md:text-4xl font-black text-brandText tracking-tight mb-4">
              O que fazemos de melhor
            </p>
            <p className="text-brandTextMuted text-sm md:text-base leading-relaxed">
              Criamos soluções tecnológicas avançadas e personalizadas para destacar sua empresa e otimizar seus processos.
            </p>
          </div>

          {/* Grid of Cards */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredServices.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                className="glass-card p-8 rounded-2xl border-brandBorder hover:border-brandPrimary/30 transition-smooth group flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 rounded-xl bg-brandCard border border-brandBorder/80 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-brandText mb-4">
                    {service.title}
                  </h3>
                  <p className="text-brandTextMuted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                <Link 
                  to="/servicos" 
                  className="inline-flex items-center gap-1 text-xs font-bold text-brandPrimary hover:underline"
                >
                  Saiba mais <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. DIFERENCIAIS */}
      <section className="py-24 relative bg-brandCard/30 border-y border-brandBorder/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Header info */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="text-xs font-bold text-brandSecondary tracking-widest uppercase">
                Por que a Pinfall?
              </h2>
              <p className="text-3xl sm:text-4xl font-black text-brandText leading-tight">
                Engenharia de software focada no seu crescimento
              </p>
              <p className="text-brandTextMuted text-sm md:text-base leading-relaxed">
                Não criamos apenas códigos; desenhamos estratégias digitais de alto nível. Cada linha de código é planejada para maximizar a performance, gerar conversão e oferecer uma experiência premium aos seus usuários.
              </p>
              
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brandPrimary" />
                  <span className="font-semibold text-sm text-brandText">Projetos 100% responsivos e otimizados</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brandSecondary" />
                  <span className="font-semibold text-sm text-brandText">Time experiente e suporte contínuo</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brandPrimary" />
                  <span className="font-semibold text-sm text-brandText">Entrega ágil com metodologias modernas</span>
                </div>
              </div>
            </div>

            {/* Right Grid values */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {differentials.map((item, index) => (
                <div 
                  key={index} 
                  className="glass-card p-6 rounded-xl border-brandBorder hover:border-brandBorderHover transition-smooth"
                >
                  <div className="w-10 h-10 rounded-lg bg-brandBg/60 border border-brandBorder/50 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h4 className="text-base font-bold text-brandText mb-2">{item.title}</h4>
                  <p className="text-brandTextMuted text-xs leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PORTFÓLIO */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
                Portfólio de Sucesso
              </h2>
              <p className="text-3xl md:text-4xl font-black text-brandText tracking-tight">
                Nossos últimos projetos
              </p>
            </div>
            <Link 
              to="/sobre" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card hover:bg-brandCardHover font-semibold text-sm text-brandText transition-all border-brandBorderHover"
            >
              Conhecer a agência
              <ArrowRight className="w-4 h-4 text-brandPrimary" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioItems.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden border-brandBorder hover:border-brandPrimary/20 transition-smooth group"
              >
                {/* Visual Area */}
                <div className="relative aspect-video w-full overflow-hidden bg-brandCard flex items-center justify-center">
                  {project.image.includes('gradient') ? (
                    <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradientClass} flex items-center justify-center p-8`}>
                      <div className="w-full h-full rounded-lg border border-white/5 bg-black/40 backdrop-blur-md flex items-center justify-center font-bold text-xl text-brandText/40">
                        {project.title} Interface
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  )}
                  {/* Category Badge overlay */}
                  <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-brandBg/80 border border-brandBorder/80 text-brandPrimary rounded-full backdrop-blur-md shadow-md">
                    {project.category}
                  </span>
                </div>

                {/* Details Area */}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-brandText mb-2 group-hover:text-brandPrimary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-brandTextMuted text-sm leading-relaxed mb-4">
                    {project.desc}
                  </p>
                  <Link 
                    to="/contato" 
                    className="inline-flex items-center gap-2 text-xs font-bold text-brandText hover:text-brandPrimary transition-colors"
                  >
                    Ver caso de estudo <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESSO DE TRABALHO (TIMELINE) */}
      <section className="py-24 relative bg-brandCard/20 border-t border-brandBorder/30">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-xs font-bold text-brandSecondary tracking-widest uppercase mb-3">
              Como trabalhamos
            </h2>
            <p className="text-3xl md:text-4xl font-black text-brandText tracking-tight mb-4">
              Nosso processo de desenvolvimento
            </p>
            <p className="text-brandTextMuted text-sm md:text-base leading-relaxed">
              Estrutura ágil passo a passo para garantir entregas de altíssima qualidade no menor tempo.
            </p>
          </div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Vertical Line on Desktop */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brandPrimary via-brandSecondary to-brandPrimary/10 hidden lg:block -translate-x-1/2" />

            <div className="flex flex-col gap-16 lg:gap-24">
              {workflowSteps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Node Point (Desktop only) */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-brandCard border-2 border-brandPrimary/80 flex items-center justify-center z-10 hidden lg:flex shadow-glow-blue">
                      <div className="w-2.5 h-2.5 bg-brandSecondary rounded-full animate-pulse" />
                    </div>

                    {/* Step Card */}
                    <div className={`w-full lg:w-1/2 ${isEven ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                      <div className="glass-card p-8 rounded-2xl border-brandBorder hover:border-brandPrimary/20 transition-smooth inline-block text-left w-full shadow-lg">
                        <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary mb-4 block">
                          {step.step}
                        </span>
                        <h3 className="text-xl font-bold text-brandText mb-3">
                          {step.title}
                        </h3>
                        <p className="text-brandTextMuted text-sm leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Empty Space filler for Grid Balance */}
                    <div className="w-full lg:w-1/2 hidden lg:block" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA FINAL SECTION (Is in Footer) */}
    </div>
  );
}
