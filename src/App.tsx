/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Shield, 
  BarChart3, 
  Users, 
  ChevronRight, 
  FileText, 
  Lock, 
  Award, 
  ExternalLink,
  Scale,
  Building2,
  CheckCircle2,
  Menu,
  X,
  Calendar,
  Zap,
  MapPin,
  TrendingUp,
  ChevronDown,
} from 'lucide-react';

const ScrollIndicator = ({ text = "Role para explorar" }: { text?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: false }}
    className="py-6 flex flex-col items-center gap-3 text-[#c5a059]/40"
  >
    <span className="text-[9px] uppercase tracking-[0.4em] font-bold mb-1">{text}</span>
    <div className="w-[1px] h-12 bg-gradient-to-b from-[#c5a059]/60 to-transparent relative">
      <motion.div 
        animate={{ y: [0, 32, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#c5a059] rounded-full shadow-[0_0_10px_rgba(197,160,89,0.5)]"
      />
    </div>
  </motion.div>
);

interface TimelineItemProps {
  item: {
    date: string;
    title: string;
    description: string;
    result: string;
    icon: React.ReactNode;
  };
  index: number;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="relative flex flex-col md:flex-row items-center group"
    >
      {/* Static Connector Node (Background) */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#0a1128] border-2 border-slate-700 z-10 group-hover:border-[#c5a059] transition-colors"></div>
      
      {/* Side 1: Date */}
      <div className={`hidden md:block w-1/2 pr-12 text-right ${index % 2 !== 0 ? 'md:order-last md:text-left md:pl-12 md:pr-0' : ''}`}>
        <span className="text-[#c5a059] font-bold text-lg">{item.date}</span>
      </div>

      {/* Side 2: Card */}
      <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 !== 0 ? 'md:pr-12' : 'md:pl-12'}`}>
        <div className="bg-[#16213e] p-6 rounded-2xl border border-slate-700 group-hover:border-[#c5a059]/50 transition-all shadow-lg hover:shadow-[#c5a059]/5">
          <div className="md:hidden mb-2">
            <span className="text-[#c5a059] font-bold text-sm">{item.date}</span>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[#0a1128] rounded-lg text-[#c5a059]">
              {item.icon}
            </div>
            <h4 className="font-bold text-lg text-white">{item.title}</h4>
          </div>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">
            {item.description}
          </p>
          <div className="bg-[#0a1128]/50 p-3 rounded-xl border border-slate-800/50">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block mb-1">Resultado Técnico</span>
            <p className="text-xs text-[#c5a059] italic">{item.result}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timelineRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 40,
    restDelta: 0.001
  });

  const dotY = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { 
      label: 'GESTORES PÚBLICOS INELEGÍVEIS EM RAZÃO DE CONTAS REJEITADAS NO TCU', 
      value: '414', 
      color: 'text-red-400',
      group: 'Números de 2024'
    },
    { 
      label: 'GESTORES PÚBLICOS INELEGÍVEIS EM RAZÃO DE CONTAS REJEITADAS NO TCE-BA', 
      value: '597', 
      color: 'text-red-400',
      group: 'Números de 2024'
    },
    { 
      label: 'PARECERES PRÉVIOS PELA REJEIÇÃO DE CONTAS', 
      value: '584', 
      color: 'text-red-400',
      subtext: '(DESTES, 267 EMBASARAM REPRESENTAÇÃO AO PGJ)',
      group: 'Histórico 2017-2024 (TCM)'
    },
    { 
      label: 'DECISÕES QUE GERAVAM INELEGIBILIDADE AOS PRESIDENTES DE CÂMARA', 
      value: '53', 
      color: 'text-red-400',
      subtext: '(DESTAS, 15 EMBASARAM REPRESENTAÇÃO À PGJ)',
      group: 'Histórico 2017-2024 (TCM)'
    },
  ];

  const pillars = [
    {
      title: "Escritório Álvaro Ferreira",
      subtitle: "Blindagem Jurídica",
      description: "Atuação preventiva e defensiva focada na higidez do mandato e na segurança do pós-mandato.",
      icon: <Scale className="w-8 h-8" />,
    },
    {
      title: "Augusto Castro",
      subtitle: "Articulação Política",
      description: "Relações institucionais de alto nível e construção de redes políticas qualificadas.",
      icon: <Users className="w-8 h-8" />,
    },
    {
      title: "INAM",
      subtitle: "Excelência Técnica",
      description: "Capacitação de equipes, organização de processos e elevação do padrão de governança local.",
      icon: <Building2 className="w-8 h-8" />,
    }
  ];

  const timelineItems = [
    {
      date: "10-fev.",
      title: "REUNIÃO COM O PREFEITO",
      description: "apresentação do projeto de atuação conjunta entre o campo jurídico, político e técnico com a atuação do INAM",
      result: "A apresentação se revelou bem didática e convincente, aparentando ter sido bem compreendida e aprovada.",
      icon: <Users className="w-5 h-5" />,
    },
    {
      date: "23-fev.",
      title: "METODOLOGIA DO TRABALHO JURÍDICO DE PROTEÇÃO AOS GESTORES.",
      description: "Acelerado o trabalho de organização da metodologia do trabalhos jurídico de proteção a gestores, com a ambição de conter todos os riscos de acusação de ilícito penal, improbidade e geração de inelegibilidade. Todo o fluxo dos trabalhos já definidos.",
      result: "Este trabalho é continuado, demanda aparato tecnológico de rastreamento, pessoal devidamente capacitado. Ainda está se desenvolvendo com poucas pessoas, necessitando de incremento orçamentário para avançar.",
      icon: <Shield className="w-5 h-5" />,
    },
    {
      date: "25-fev.",
      title: "REUNIÃO COM O MINISTÉRIO PÚBLICO ESTADUAL",
      description: "Tratar sobre o TAC do Concurso Público dos técnicos administrativos, cargos de nível médio",
      result: "Além do assunto pautado houve desdobramento das conversas para discussão sobre governança e capacitação do servidores. Assunto que se comunica com o projeto.",
      icon: <Scale className="w-5 h-5" />,
    },
    {
      date: "27-fev.",
      title: "REUNIÕES EM SALVADOR",
      description: "Além da pauta oficial da viagem para diligenciar MS e provocar o NACP, foi aproveitado a viagem para adotar providências para definição de endereço e estrutura do escritório da capital e reestruturação do INAM",
      result: "Ficou basicamente alinhado o local de funcionamento e os critérios para arregimentação da equipe. Também foi combinado quem se encarregaria de fazer alterações no estatuto do INAM",
      icon: <MapPin className="w-5 h-5" />,
    },
    {
      date: "2-mar.",
      title: "Alinhamento Estratégico",
      description: "Consultoria com psicólogos comportamentais para definição de perfis de público-alvo.",
      result: "Equipe técnica alinhada à cultura de excelência e foco em resultados institucionais.",
      icon: <Users className="w-5 h-5" />,
    },
    {
      date: "3-mar.",
      title: "REUNIÃO NA SECRETARIA DE COMUNICAÇÃO",
      description: "Em reunião com o Secretário Thiago Barra iniciamos as tratativas para realização de um grande evento de governança com a participação de várias autoridades sobre gestão, governança e compliance.",
      result: "Alinhou-se a realização do evento preferencialmente, e a princípio, no mês da cidade (julho), com o propósito de alcance regional, envolvendo outros prefeitos e lideranças da região, com a finalidade de consolidar o Município de Itabuna como vetor de boas práticas na Administração Pública.",
      icon: <Zap className="w-5 h-5" />,
    },
    {
      date: "4-mar.",
      title: "CONEXÃO COM O MINISTÉRIO PÚBLICO FEDERAL",
      description: "Em conversa com uma das coordenadoras do Ministério Público Federal, Dra. Marcela Fonseca, que se comprometeu envolver o segundo coordenador, ficou alinhado reunião",
      result: "O objetivo é envolver o MPF no núcleo de definição de providências de gestão do Município (com relação aos programas federais) e buscar a participação do órgão no evento de governança a ser realizado.",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      date: "6-mar.",
      title: "PROGRAMAÇÃO VISUAL DO SISTEMA INTEGRADO DO PROJETO.",
      description: "O apoio de marketing do projeto apresentou um plano embrionário de toda a programação visual do projeto, definindo identidade visual da estrutura jurídica e do Instituto de Administração.",
      result: "A programação visual é muito importante posto que será a cara de todo o processo de divulgação e propagação do projeto, além de ser necessários para as comunicações, em especial nas redes sociais.",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      date: "9-mar.",
      title: "FORMAÇÃO DE EQUIPE DE INVESTIGAÇÃO DE PÚBLICO ALVO",
      description: "Foi definido um grupo de pessoas encarregadas de fazer o levantamento de nomes, telefones, WhatsApp, Instagram e facebook de prefeitos, vices vereadores, secretários e principais lideranças de oposição dos 417 municípios da Bahia",
      result: "O serviço ainda caminha com certa lentidão em função da necessidade da utilização de apoio tecnológico para acelerar as investigações e os rastreamentos. Por enquanto tem se buscado avançar com pesquisas rudimentares.",
      icon: <Users className="w-5 h-5" />,
    },
    {
      date: "10-mar.",
      title: "REDES SOCIAIS E IMPULSIONAMENTOS.",
      description: "Concluída a etapa inicial de endereços nas redes sociais com uma já tímida divulgação via Instagram, Facebook e Google Ads com vista à divulgação e consolidação do projeto.",
      result: "Montada a metodologia do trabalho de proteção jurídica aos gestores, definida uma equipe inicial responsável, formada a base para que o INAM se efetive na capacitação das equipes, a divulgação pelas redes será a forma principal de disseminação do projeto.",
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      date: "11-mar.",
      title: "CONSTRUÇÃO DO ALICERCE NA CAPITAL",
      description: "Entre os dias 11 e 18 de março foram realizadas várias reuniões na capital com vistas a firmar compromissos com parceiros para parcerias na áreas de capacitação, definição da sede o escritório físico e a fixação do endereço e estrutura básica do INAM",
      result: "Alinhou-se satisfatoriamente a definição do escritório, com data de 31 de março para celebração do compromisso. Quanto às parcerias para promoção das capacitações através do INAM, envolver-se-á múltiplos aliados e continuarão se desenrolando.",
      icon: <Building2 className="w-5 h-5" />,
    },
    {
      date: "19-mar.",
      title: "DESENVOLVIMENTO DAS METODOLOGIAS",
      description: "Confirmando o que já se previa, o sistema e a metodologia dos serviços de proteção ao gestor, são produtos que permanecerão em constantes evolução. O feriadão de São José serviu para avançarmos no aprimoramento.",
      result: "Durante o restante do mês de março, o trabalho de evolução se desenvolverá até o dia 29 de março, quando seguiremos para consolidar as amarrações da capital. Reuniões agendadas para os dias 30 e 31, seguindo se, provavelmente, durante a semana santa.",
      icon: <Zap className="w-5 h-5" />,
    },
    {
      date: "20-mar.",
      title: "Consolidação e Avanço Estratégico",
      description: "Iniciamos agora a fase de expansão da influência institucional e articulação para garantir a governabilidade.",
      result: "Prontidão operacional plena e ativação das conexões estratégicas fundamentais para o sucesso da gestão.",
      icon: <TrendingUp className="w-5 h-5" />,
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a1128] text-slate-100 font-sans selection:bg-[#c5a059] selection:text-[#0a1128]">
      {/* Floating Menu Button */}
      <div className="fixed top-6 right-6 z-[100]">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-14 h-14 bg-[#c5a059]/10 backdrop-blur-md border border-[#c5a059]/30 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(197,160,89,0.1)] hover:scale-110 transition-transform active:scale-95 text-[#c5a059]"
        >
          {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Floating Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed inset-0 z-[90] bg-[#0a1128]/95 backdrop-blur-md flex items-center justify-center"
        >
          <div className="flex flex-col gap-8 text-center">
            <a href="#" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-[#c5a059] transition-colors uppercase tracking-tighter">Apresentação</a>
            <a href="#agenda" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-[#c5a059] transition-colors uppercase tracking-tighter">O que já fizemos</a>
            <a href="#stats" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-[#c5a059] transition-colors uppercase tracking-tighter">Os Números</a>
            <a href="#solucao" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold hover:text-[#c5a059] transition-colors uppercase tracking-tighter">Solução</a>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative pt-12 pb-12 md:pt-20 md:pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#c5a059]/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <img 
              src="https://janerik.com.br/wp-content/uploads/2026/03/Ativo-1INAM2-scaled.png" 
              alt="INAM Logo" 
              className="h-16 md:h-20 w-auto object-contain mb-8"
              referrerPolicy="no-referrer"
            />
            <span className="inline-block px-4 py-1 border border-[#c5a059]/30 rounded-full text-[#c5a059] text-xs font-bold uppercase tracking-[0.2em] mb-6 animate-pulse">
              Blindagem Jurídica e Política
            </span>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-8 uppercase tracking-tight">
              PROJETO DE ATUAÇÃO INTEGRADA PARA <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] to-[#f0d08a]">PROTEÇÃO, GOVERNANÇA E ESTABILIDADE</span> DA GESTÃO MUNICIPAL
            </h1>
          </div>
        </div>
      </section>

      {/* Scroll Indicator - Positioned after Hero */}
      <div className="flex justify-center -mt-8 mb-12 relative z-20">
        <ScrollIndicator />
      </div>

      {/* Timeline Section - MOVED TO TOP after Hero */}
      <section id="agenda" ref={timelineRef} className="py-12 md:py-24 bg-slate-900/30 border-y border-slate-800 overflow-hidden relative">
        <div className="container mx-auto px-6">
           <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">O que já fizemos</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Evolução metódica do suporte estratégico para assegurar a blindagem plena do gestor.</p>
           </div>

           <div className="relative">
              {/* Center Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#c5a059] via-slate-700 to-transparent">
                 {/* Animated Progress Dot */}
                 <motion.div 
                    style={{ top: dotY }}
                    className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#c5a059] shadow-[0_0_20px_rgba(197,160,89,0.8)] z-20 flex items-center justify-center"
                 >
                    <div className="w-2 h-2 bg-[#0a1128] rounded-full"></div>
                 </motion.div>
              </div>

              <div className="space-y-16">
                 {timelineItems.map((item, index) => (
                    <TimelineItem key={index} item={item} index={index} />
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="pb-8 md:pb-12 bg-[#0a1128]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <div className="h-px w-20 bg-[#c5a059] mb-8"></div>
            <p className="text-xl md:text-3xl text-slate-200 leading-snug md:leading-relaxed font-light tracking-tight">
              O projeto nasce da compreensão de que <span className="text-[#c5a059] font-medium">governar, nos tempos atuais, exige muito mais do que boas intenções</span> e capacidade administrativa. Exige proteção institucional, articulação política qualificada e segurança jurídica permanente para que o gestor público possa decidir, executar e liderar sem receios indevidos.
            </p>
          </div>
        </div>
      </section>

      {/* Redesigned Highlight Sections */}
      <section className="pt-8 pb-12 bg-[#0a1128] relative">
        <div className="container mx-auto px-6 space-y-8">
          {/* Highlight 1 - Speech Bubble Style */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto relative"
          >
            <div className="bg-gradient-to-br from-[#16213e] to-[#0a1128] border-2 border-[#c5a059] p-10 md:p-16 rounded-[2rem] md:rounded-[3rem] shadow-[0_0_50px_rgba(197,160,89,0.15)] relative z-10">
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-[#c5a059] rounded-full flex items-center justify-center shadow-lg">
                <FileText className="text-[#0a1128] w-8 h-8" />
              </div>
              <p className="text-xl md:text-3xl text-white leading-relaxed font-medium italic tracking-tight text-center">
                "Propõe-se, assim, a construção de uma atuação integrada e estratégica entre os campos jurídico, político e técnico-administrativo, voltada à proteção dos gestores municipais, ao fortalecimento de alianças políticas sólidas e à elevação do padrão de governança local, assegurando estabilidade, credibilidade e eficiência às administrações públicas."
              </p>
              {/* Speech bubble tail */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#0a1128] border-r-2 border-b-2 border-[#c5a059] rotate-45 z-0"></div>
            </div>
          </motion.div>

          {/* Highlight 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-5xl mx-auto bg-[#16213e]/30 border border-slate-800 p-10 md:p-16 rounded-2xl shadow-xl"
          >
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed text-center">
              A iniciativa será conduzida de forma coordenada pelo <span className="text-[#c5a059] font-bold">Escritório Álvaro Ferreira Advogados e Consultores</span>, responsável pela atuação jurídica preventiva e defensiva; por <span className="text-[#c5a059] font-bold text-2xl mx-1">Augusto Castro</span>, na articulação política e nas relações institucionais; e pelo <span className="text-[#c5a059] font-bold">Instituto de Administração Municipal – INAM</span>, concebido como instrumento técnico e estratégico de capacitação de equipes, organização de processos e qualificação da gestão.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-2 md:py-10 bg-slate-900/50 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-[#16213e]/30 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between group hover:border-[#c5a059]/30 transition-all">
                <div>
                  <div className="text-xs font-bold text-[#c5a059] uppercase tracking-widest mb-4 opacity-70">
                    {stat.group}
                  </div>
                  <div className={`text-4xl font-bold mb-4 ${stat.color} group-hover:scale-105 transition-transform duration-500`}>
                    {stat.value}
                  </div>
                  <div className="text-slate-300 uppercase tracking-tight text-[10px] font-bold leading-tight">
                    {stat.label}
                  </div>
                </div>
                {stat.subtext && (
                  <div className="mt-4 pt-4 border-t border-slate-800 text-[9px] text-slate-500 italic font-medium">
                    {stat.subtext}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center mt-12 text-slate-500 text-sm max-w-2xl mx-auto italic">
            Dados compilados de tribunais de contas (TCU, TCE, TCM) evidenciam a vulnerabilidade do sistema e a necessidade de proteção profissional.
          </p>
          <ScrollIndicator />
        </div>
      </section>

      {/* Solutions Pillars */}
      <section id="solucao" className="py-2 md:py-12">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">A Estrutura de Atuação Master</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Convergência estratégica para mitigar riscos de improbidade e garantir a governabilidade.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <div key={i} className="bg-[#16213e]/40 border border-slate-800 p-8 rounded-2xl hover:border-[#c5a059]/50 transition-all group">
                <div className="w-16 h-16 bg-[#0a1128] border border-slate-700 rounded-xl flex items-center justify-center text-[#c5a059] mb-6 group-hover:bg-[#c5a059] group-hover:text-[#0a1128] transition-all">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#c5a059] transition-colors">{pillar.title}</h3>
                <h4 className="text-[#c5a059] text-xs font-bold uppercase tracking-widest mb-4">{pillar.subtitle}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
          <ScrollIndicator />
        </div>
      </section>

      {/* Credits Section (Replaces Footer) */}
      <section className="py-12 bg-slate-950 border-t border-slate-900">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center">
            <img 
              src="https://janerik.com.br/wp-content/uploads/2026/03/Ativo-1INAM2-scaled.png" 
              alt="INAM Logo" 
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
