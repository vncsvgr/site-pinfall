import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, Send, CheckCircle2, 
  AlertCircle, MessageSquare, Building2, User 
} from 'lucide-react';

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    whatsapp: '',
    service: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Pre-fill service from navigation state (routed from Services page)
  useEffect(() => {
    if (location.state && location.state.selectedService) {
      setFormData((prev) => ({
        ...prev,
        service: location.state.selectedService
      }));
    }
  }, [location]);

  const servicesOptions = [
    'Desenvolvimento de Sites',
    'Sistemas Web & ERPs',
    'Landing Pages de Alta Conversão',
    'SEO & Otimização de Performance',
    'Integrações robustas',
    'Automações de WhatsApp',
    'Consultoria Digital Estratégica',
    'Outro projeto / Não listado'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Por favor, digite seu nome.';
    if (!formData.email.trim()) {
      newErrors.email = 'Por favor, digite seu e-mail.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Digite um e-mail válido.';
    }
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = 'Por favor, digite seu WhatsApp.';
    }
    if (!formData.service) newErrors.service = 'Escolha um serviço para continuarmos.';
    if (!formData.message.trim()) newErrors.message = 'Por favor, descreva brevemente seu projeto.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        name: '',
        company: '',
        email: '',
        whatsapp: '',
        service: '',
        message: ''
      });
    }, 1800);
  };

  const contactInfos = [
    {
      icon: <Mail className="w-6 h-6 text-brandPrimary" />,
      title: 'E-mail Comercial',
      value: 'contato@pinfall.com.br',
      link: 'mailto:contato@pinfall.com.br',
      actionLabel: 'Enviar e-mail'
    },
    {
      icon: <Phone className="w-6 h-6 text-brandSecondary" />,
      title: 'WhatsApp Oficial',
      value: '(11) 99999-9999',
      link: 'https://wa.me/5511999999999?text=Olá! Gostaria de conversar sobre um projeto com a Pinfall.',
      actionLabel: 'Iniciar conversa'
    },
    {
      icon: <MapPin className="w-6 h-6 text-brandPrimary" />,
      title: 'Nosso Escritório',
      value: 'Av. Paulista, 1000 - São Paulo, SP',
      link: '#',
      actionLabel: 'Ver no Google Maps'
    }
  ];

  return (
    <div className="relative w-full overflow-hidden pt-36 pb-20">
      {/* Glow Lights */}
      <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] blur-light-1 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] blur-light-2 rounded-full opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-xs font-bold text-brandPrimary tracking-widest uppercase mb-3">
            Contato
          </h1>
          <p className="text-4xl md:text-5xl font-black text-brandText tracking-tight mb-4 leading-tight">
            Pronto para dar o <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandPrimary to-brandSecondary">próximo passo</span>?
          </p>
          <p className="text-brandTextMuted text-base leading-relaxed">
            Preencha o formulário abaixo descrevendo seu projeto ou entre em contato diretamente pelos nossos canais de atendimento. Responderemos em até 2 horas úteis com uma proposta comercial ou agendamento para alinhamento técnico.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Infos */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {contactInfos.map((info, index) => (
              <div 
                key={index}
                className="glass-card p-6 rounded-2xl border-brandBorder hover:border-brandPrimary/20 transition-smooth flex gap-5 items-start group"
              >
                <div className="w-12 h-12 rounded-xl bg-brandCard border border-brandBorder flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {info.icon}
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-sm font-semibold text-brandTextMuted uppercase tracking-wider">
                    {info.title}
                  </h4>
                  <span className="text-base font-bold text-brandText leading-tight">
                    {info.value}
                  </span>
                  {info.link !== '#' && (
                    <a 
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-brandPrimary hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      {info.actionLabel} &rarr;
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Fictitious Map Representation */}
            <div className="glass-card rounded-2xl border-brandBorder overflow-hidden h-64 relative flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-brandCard bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:20px_20px] -z-10" />
              <div className="absolute inset-0 bg-gradient-to-tr from-brandPrimary/10 to-brandSecondary/10 blur-2xl opacity-60 rounded-full" />
              <div className="text-center z-10 flex flex-col items-center gap-3">
                <MapPin className="w-8 h-8 text-brandPrimary animate-bounce" />
                <span className="text-xs font-bold uppercase tracking-wider text-brandText">
                  Atendimento Digital Global
                </span>
                <span className="text-brandTextMuted text-[10px] max-w-xs leading-relaxed">
                  Sediados em São Paulo - SP, mas conectando e entregando software de alto padrão para empresas em todo o mundo.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 relative">
            <div className="glass-card p-8 md:p-10 rounded-3xl border-brandBorder shadow-2xl relative overflow-hidden min-h-[580px]">
              
              {/* Form header glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-brandPrimary/5 blur-3xl rounded-full" />
              
              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-5"
                  >
                    <h3 className="text-xl font-bold text-brandText mb-1">
                      Envie uma mensagem
                    </h3>

                    {/* Inputs Row 1: Name and Company */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-bold text-brandTextMuted uppercase">
                          Seu Nome *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Ex: João Silva"
                            className={`w-full py-3 pl-10 pr-4 rounded-xl glass-input text-sm text-brandText ${
                              errors.name ? 'border-red-500/40 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' : ''
                            }`}
                          />
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-brandTextMuted" />
                        </div>
                        {errors.name && (
                          <span className="text-xs font-medium text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Company input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="company" className="text-xs font-bold text-brandTextMuted uppercase">
                          Sua Empresa / Cargo
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Ex: Pinfall Ltda"
                            className="w-full py-3 pl-10 pr-4 rounded-xl glass-input text-sm text-brandText"
                          />
                          <Building2 className="absolute left-3.5 top-3.5 w-4 h-4 text-brandTextMuted" />
                        </div>
                      </div>
                    </div>

                    {/* Inputs Row 2: Email and Whatsapp */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Email input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-xs font-bold text-brandTextMuted uppercase">
                          E-mail Comercial *
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Ex: joao@empresa.com"
                            className={`w-full py-3 pl-10 pr-4 rounded-xl glass-input text-sm text-brandText ${
                              errors.email ? 'border-red-500/40 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' : ''
                            }`}
                          />
                          <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-brandTextMuted" />
                        </div>
                        {errors.email && (
                          <span className="text-xs font-medium text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Whatsapp input */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="whatsapp" className="text-xs font-bold text-brandTextMuted uppercase">
                          WhatsApp *
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="whatsapp"
                            name="whatsapp"
                            value={formData.whatsapp}
                            onChange={handleInputChange}
                            placeholder="Ex: (11) 99999-9999"
                            className={`w-full py-3 pl-10 pr-4 rounded-xl glass-input text-sm text-brandText ${
                              errors.whatsapp ? 'border-red-500/40 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' : ''
                            }`}
                          />
                          <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-brandTextMuted" />
                        </div>
                        {errors.whatsapp && (
                          <span className="text-xs font-medium text-red-400 flex items-center gap-1 mt-0.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.whatsapp}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Input 3: Desired Service */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="service" className="text-xs font-bold text-brandTextMuted uppercase">
                        Qual serviço você deseja orçar? *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full py-3 px-4 rounded-xl glass-input text-sm text-brandText bg-brandCard cursor-pointer ${
                          errors.service ? 'border-red-500/40 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' : ''
                        }`}
                      >
                        <option value="" disabled className="text-brandTextMuted">
                          Selecione o serviço...
                        </option>
                        {servicesOptions.map((opt, oIndex) => (
                          <option key={oIndex} value={opt} className="bg-brandBg text-brandText">
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span className="text-xs font-medium text-red-400 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                        </span>
                      )}
                    </div>

                    {/* Input 4: Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold text-brandTextMuted uppercase">
                        Descreva brevemente o projeto *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Ex: Preciso de um site institucional moderno integrado ao meu CRM de leads, com área de blog e alta pontuação no Google."
                        rows="4"
                        className={`w-full py-3 px-4 rounded-xl glass-input text-sm text-brandText ${
                          errors.message ? 'border-red-500/40 focus:border-red-500 focus:shadow-[0_0_15px_rgba(239,68,68,0.2)]' : ''
                        }`}
                      />
                      {errors.message && (
                        <span className="text-xs font-medium text-red-400 flex items-center gap-1 mt-0.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="mt-4 px-8 py-4 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary text-brandBg font-bold text-sm tracking-wide shadow-glow-combined hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-brandBg border-t-transparent animate-spin rounded-full" />
                          Processando solicitação...
                        </>
                      ) : (
                        <>
                          Enviar proposta <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="absolute inset-0 p-8 md:p-12 flex flex-col items-center justify-center text-center gap-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-brandPrimary/10 border border-brandPrimary/30 flex items-center justify-center text-brandPrimary shadow-[0_0_30px_rgba(0,240,255,0.2)] animate-pulse mb-2">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    
                    <h3 className="text-2xl font-black text-brandText">
                      Proposta enviada com sucesso!
                    </h3>
                    
                    <p className="text-brandTextMuted text-sm max-w-md leading-relaxed">
                      Olá! Agradecemos seu contato. Recebemos seus dados técnicos. Nosso especialista de negócios e tecnologia analisará seu pedido e entrará em contato em até **2 horas úteis**.
                    </p>

                    <div className="h-px bg-brandBorder/50 w-full max-w-sm my-4" />

                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="px-6 py-2.5 rounded-full border border-brandPrimary/30 text-brandText hover:border-brandPrimary hover:shadow-glow-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                    >
                      Enviar nova mensagem
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
