import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Globe, Cpu, Sparkles, Search, Link2, 
  MessageSquare, Lightbulb, Check, ArrowRight 
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 35 },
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

export default function Services() {
  const servicesList = [
    {
      id: 'sites',
      icon: <Globe className="w-8 h-8 text-brandPrimary" />,
      title: 'Desenvolvimento de Sites',
      description: 'Construímos sites institucionais modernos de altíssimo desempenho, focados em transmitir autoridade, contar a história da sua marca de forma premium e capturar leads qualificados.',
      benefits: [
        'Design moderno exclusivo e sob medida',
        'Performance nota 100% no Google Lighthouse',
        'Otimização completa para SEO e redes sociais',
        'Administração simples e amigável'
      ],
      techs: ['React', 'Vite', 'TailwindCSS', 'Framer Motion'],
      example: 'Portais corporativos, blogs institucionais, sites de serviços profissionais.'
    },
    {
      id: 'sistemas',
      icon: <Cpu className="w-8 h-8 text-brandSecondary" />,
      title: 'Sistemas Web & ERPs',
      description: 'Desenvolvemos painéis de controle, dashboards interativos, ERPs completos e CRMs robustos moldados de acordo com as regras específicas do seu modelo de negócios.',
      benefits: [
        'Arquitetura em nuvem escalável e ultra segura',
        'Dashboards interativos com gráficos em tempo real',
        'Automatização de controles financeiros e operacionais',
        'Níveis avançados de acesso e permissões'
      ],
      techs: ['Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
      example: 'Plataformas SaaS, gerenciadores de processos internos, ERPs administrativos.'
    },
    {
      id: 'landing-pages',
      icon: <Sparkles className="w-8 h-8 text-brandPrimary" />,
      title: 'Landing Pages de Alta Conversão',
      description: 'Projetamos páginas de vendas rápidas, focadas em um único objetivo: transformar seus visitantes em compradores reais ou contatos prontos para fechar negócio.',
      benefits: [
        'Foco absoluto em conversão (UX/UI testada)',
        'Copywriting persuasivo integrado ao layout',
        'Integração direta com CRMs e automações',
        'Carregamento instantâneo no mobile'
      ],
      techs: ['React', 'TailwindCSS', 'Lucide Icons'],
      example: 'Páginas de vendas de infoprodutos, capturas de leads para eventos, páginas de lançamento.'
    },
    {
      id: 'seo',
      icon: <Search className="w-8 h-8 text-brandSecondary" />,
      title: 'SEO & Otimização de Performance',
      description: 'Ajustamos seu site atual ou criamos um novo arquitetado para ficar no topo dos buscadores. Melhoramos radicalmente a velocidade de carregamento e indexação orgânica.',
      benefits: [
        'Apareça organicamente na primeira página do Google',
        'Correção de erros técnicos de rastreamento',
        'Otimização de Core Web Vitals (FCP, LCP, CLS)',
        'Pesquisa aprofundada de palavras-chave do setor'
      ],
      techs: ['Google Analytics', 'Google Search Console', 'Lighthouse Auditor'],
      example: 'Otimização estrutural de portais, SEO local para negócios físicos.'
    },
    {
      id: 'integracoes',
      icon: <Link2 className="w-8 h-8 text-brandPrimary" />,
      title: 'Integrações robustas',
      description: 'Conectamos suas plataformas existentes (meios de pagamento, CRMs, planilhas, erps legados) por meio de APIs personalizadas, assegurando tráfego de dados seguro.',
      benefits: [
        'Sincronização instantânea de dados sem erros',
        'Conexão estável com meios de pagamento seguros',
        'Integração de leads com RD Station, Hubspot, etc.',
        'Eliminação de processos manuais repetitivos'
      ],
      techs: ['REST APIs', 'Webhooks', 'OAuth 2.0', 'Express'],
      example: 'Disparo automático de nota fiscal, sincronização de leads e carrinhos abandonados.'
    },
    {
      id: 'automacoes',
      icon: <MessageSquare className="w-8 h-8 text-brandSecondary" />,
      title: 'Automações de WhatsApp',
      description: 'Implementamos inteligência no seu principal canal de atendimento. Chatbots dinâmicos para triagem, envio automático de alertas, boletos e acompanhamento pós-venda.',
      benefits: [
        'Atendimento simultâneo e instantâneo 24/7',
        'Fluxo de vendas automatizado inteligente',
        'Disparo de mensagens em massa qualificadas',
        'Integração total com ERPs para status de pedidos'
      ],
      techs: ['WhatsApp Business API', 'Node-RED', 'Dialogflow / IA'],
      example: 'Robôs de suporte ao cliente, atendentes virtuais imobiliários, lembretes de consultas.'
    },
    {
      id: 'consultoria',
      icon: <Lightbulb className="w-8 h-8 text-brandPrimary" />,
      title: 'Consultoria Digital Estratégica',
      description: 'Se sua empresa está confusa sobre qual stack tecnológica adotar ou como organizar a migração de um sistema legado, desenhamos a arquitetura do projeto detalhadamente.',
      benefits: [
        'Análise aprofundada de viabilidade técnica',
        'Definição da stack com melhor custo-benefício',
        'Roadmap claro de desenvolvimento e marcos',
        'Garantia de segurança da informação'
      ],
      techs: ['System Design', 'Cloud Architecture', 'Agile Product Management'],
      example: 'Desenho de arquitetura de novos sistemas, diagnósticos de segurança e performance.'
    }
  ];

  return (
    <div className="relative w-full overflow-hidden pt-36 pb-20">
      {/* Decorative Blur elements */}
      <div className="absolute top-[5%] left-[-10%] w-[55%] h-[55%] blur-light-1 rounded-full opacity-25 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] blur-light-2 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h1 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
            O Que Oferecemos
          </h1>
          <p className="text-4xl md:text-5xl font-black text-brandText tracking-tight mb-6">
            Nossas Soluções Digitais
          </p>
          <p className="text-brandTextMuted text-base md:text-lg leading-relaxed">
            De ponta a ponta, projetamos e construímos o ecossistema tecnológico necessário para destacar sua marca no mercado e automatizar os processos do seu negócio.
          </p>
        </div>

        {/* Services List Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col gap-12"
        >
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              className="glass-card rounded-3xl p-8 md:p-12 border-brandBorder hover:border-brandPrimary/20 transition-smooth group relative overflow-hidden"
            >
              {/* Internal abstract glowing dot decoration */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-brandPrimary/5 to-brandSecondary/5 blur-3xl pointer-events-none rounded-full" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                {/* Header Icon + Summary (4 cols) */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-brandCard border border-brandBorder/80 flex items-center justify-center group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all duration-300">
                    {service.icon}
                  </div>
                  <h2 className="text-2xl font-black text-brandText group-hover:text-brandPrimary transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-brandTextMuted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Benefits & Details (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div>
                    <h4 className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary tracking-wider uppercase mb-3">
                      Benefícios Principais
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {service.benefits.map((benefit, bIndex) => (
                        <li key={bIndex} className="flex items-start gap-2.5 text-sm text-brandTextMuted">
                          <Check className="w-5 h-5 text-brandPrimary shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="h-px bg-brandBorder/60" />

                  {/* Apply tech badges */}
                  <div>
                    <h4 className="text-xs font-bold text-brandText mb-2.5 uppercase tracking-wider">
                      Tecnologias Envolvidas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.techs.map((tech, tIndex) => (
                        <span key={tIndex} className="text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded bg-brandBg border border-brandBorder/70 text-brandTextMuted">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Example + CTA Orçamento (3 cols) */}
                <div className="lg:col-span-3 flex flex-col gap-6 lg:border-l lg:border-brandBorder/70 lg:pl-8 self-stretch justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-brandText mb-2.5 uppercase tracking-wider">
                      Exemplo Prático
                    </h4>
                    <p className="text-brandTextMuted text-xs leading-relaxed italic">
                      "{service.example}"
                    </p>
                  </div>

                  {/* High quality budget button with route state */}
                  <Link
                    to="/contato"
                    state={{ selectedService: service.title }}
                    className="w-full text-center py-3 rounded-full bg-brandCard hover:bg-brandCardHover border border-brandBorderHover text-brandText font-bold text-sm transition-all duration-300 inline-flex items-center justify-center gap-2 hover:border-brandPrimary hover:shadow-glow-sm"
                  >
                    Orçar este serviço
                    <ArrowRight className="w-4 h-4 text-brandPrimary" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
