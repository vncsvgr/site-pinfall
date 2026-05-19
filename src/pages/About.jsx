import { motion } from 'framer-motion';
import { 
  History, Eye, Heart, Target, ChevronRight, 
  Terminal, Globe, ShieldCheck, Database, Cpu, 
  Layers, MessageSquare, Zap 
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
      staggerChildren: 0.1
    }
  }
};

export default function About() {
  const coreValues = [
    {
      icon: <Target className="w-8 h-8 text-brandPrimary" />,
      title: 'Missão',
      desc: 'Desenvolver produtos digitais de alta performance e designs arrebatadores que empoderam marcas e automatizam processos operacionais com extrema eficiência.'
    },
    {
      icon: <Eye className="w-8 h-8 text-brandSecondary" />,
      title: 'Visão',
      desc: 'Ser referência nacional na criação de soluções digitais premium e inovadoras, destacando-se pela excelência técnica, atendimento consultivo e estética primorosa.'
    },
    {
      icon: <Heart className="w-8 h-8 text-brandPrimary" />,
      title: 'Valores',
      desc: 'Comprometimento com resultados reais, transparência radical, inovação tecnológica constante, obsessão por performance e foco total na experiência do usuário.'
    }
  ];

  const stats = [
    { value: '50+', label: 'Projetos Entregues' },
    { value: '100%', label: 'Lighthouse Score Médio' },
    { value: '99%', label: 'Satisfação dos Clientes' },
    { value: '24/7', label: 'Suporte & Monitoramento' }
  ];

  const technologies = [
    { icon: <Globe className="w-8 h-8 text-brandPrimary" />, name: 'React & Next.js', category: 'Frontend' },
    { icon: <Layers className="w-8 h-8 text-brandSecondary" />, name: 'TailwindCSS & Motion', category: 'Design/CSS' },
    { icon: <Cpu className="w-8 h-8 text-brandPrimary" />, name: 'Node.js & Python', category: 'Backend' },
    { icon: <Database className="w-8 h-8 text-brandSecondary" />, name: 'PostgreSQL & Redis', category: 'Banco de Dados' },
    { icon: <Terminal className="w-8 h-8 text-brandPrimary" />, name: 'TypeScript', category: 'Robustez/Código' },
    { icon: <ShieldCheck className="w-8 h-8 text-brandSecondary" />, name: 'Security & Cloud', category: 'Infraestrutura' }
  ];

  return (
    <div className="relative w-full overflow-hidden pt-36 pb-20">
      {/* Decorative Lights */}
      <div className="absolute top-[10%] right-[-10%] w-[45%] h-[45%] blur-light-1 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[50%] h-[50%] blur-light-2 rounded-full opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
            Quem Somos
          </h1>
          <p className="text-4xl md:text-5xl font-black text-brandText tracking-tight mb-6 leading-tight">
            Combinamos <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary">tecnologia de ponta</span> com design de alta sofisticação.
          </p>
          <p className="text-brandTextMuted text-base md:text-lg leading-relaxed">
            A **Pinfall** nasceu do desejo de preencher a lacuna entre código robusto e estética premium. Desenvolvemos ecossistemas digitais que não apenas funcionam de forma impecável, mas também encantam à primeira vista, gerando valor real e autoridade inquestionável para nossos parceiros comerciais.
          </p>
        </div>

        {/* Section 1: History & Presentation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brandCard border border-brandBorder flex items-center justify-center text-brandPrimary">
                <History className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-brandText">Nossa Trajetória</h2>
            </div>
            <p className="text-brandTextMuted text-sm md:text-base leading-relaxed">
              Fundada por desenvolvedores e designers obstinados por performance, a Pinfall cresceu rapidamente no mercado ao adotar uma filosofia simples: **entregar o melhor software possível.** 
            </p>
            <p className="text-brandTextMuted text-sm md:text-base leading-relaxed">
              Trabalhamos lado a lado com startups de tecnologia, e-commerces em ascensão, grandes corporações e profissionais liberais exigentes. Nosso portfólio reflete a seriedade e o carinho com que tratamos cada projeto, cuidando desde a análise do público-alvo até a otimização de velocidade extrema e estratégias avançadas de SEO.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            {/* Visual glow frame representing authority */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brandPrimary/10 to-brandSecondary/15 blur-2xl opacity-60 rounded-full" />
            <div className="glass-card p-8 rounded-3xl border-brandBorder/80 flex flex-col gap-6 relative shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brandPrimary/10 blur-2xl -z-10 rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-brandSecondary/10 blur-2xl -z-10 rounded-full" />
              
              <h3 className="text-lg font-bold text-brandText">Por que nos destacamos?</h3>
              <ul className="flex flex-col gap-4 text-sm text-brandTextMuted">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-brandPrimary shrink-0" />
                  <span>**Foco em Conversão:** Layouts testados e refinados para maximizar vendas e orçamentos.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-brandSecondary shrink-0" />
                  <span>**Código Limpo:** Facilidade para escalar o projeto no futuro com arquitetura modular.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-brandPrimary shrink-0" />
                  <span>**Otimização Sem Compromisso:** Pontuações excelentes em métricas Core Web Vitals do Google.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-brandSecondary shrink-0" />
                  <span>**Sistemas Integrados:** Automação total conectando ERPs, CRMs e inteligência de atendimento.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 2: Mission, Vision, Values */}
        <section className="mb-32">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {coreValues.map((val, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="glass-card p-8 rounded-2xl border-brandBorder hover:border-brandPrimary/20 transition-smooth flex flex-col gap-6"
              >
                <div className="w-16 h-16 rounded-xl bg-brandCard border border-brandBorder/80 flex items-center justify-center">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-brandText">{val.title}</h3>
                <p className="text-brandTextMuted text-sm leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Section 3: Animated Statistics */}
        <section className="glass-card rounded-3xl py-12 px-6 md:px-12 mb-32 border-brandBorder/50 shadow-2xl relative overflow-hidden bg-gradient-to-r from-brandCard via-brandBg/40 to-brandCard">
          <div className="absolute inset-0 bg-gradient-to-tr from-brandPrimary/5 to-brandSecondary/5 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col gap-2">
                <span className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary">
                  {stat.value}
                </span>
                <span className="text-brandTextMuted text-xs sm:text-sm font-semibold uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Technology Stack */}
        <section className="mb-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brandSecondary tracking-widest uppercase mb-3">
              Ecossistema Técnico
            </h2>
            <p className="text-2xl sm:text-3xl font-black text-brandText tracking-tight mb-4">
              Nossa Stack de Tecnologias
            </p>
            <p className="text-brandTextMuted text-sm leading-relaxed">
              Trabalhamos com o que há de mais moderno e estável no desenvolvimento mundial para garantir rapidez, escalabilidade e segurança.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, y: -4 }}
                className="glass-card p-6 rounded-2xl border-brandBorder hover:border-brandPrimary/30 transition-smooth text-center flex flex-col items-center justify-center gap-4 group"
              >
                <div className="w-14 h-14 rounded-full bg-brandCard border border-brandBorder/85 flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(0,240,255,0.15)] transition-all duration-300">
                  {tech.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brandText mb-1">{tech.name}</h4>
                  <span className="text-brandTextMuted text-[10px] uppercase font-semibold tracking-wider">
                    {tech.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

      </div>
    </div>
  );
}
