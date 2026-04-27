import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Heart, Eye, Sparkles, Zap, Crown, X, Menu } from 'lucide-react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';

type Projeto = {
  id: number;
  titulo: string;
  categoria: string;
  imagemCapa: string;
  descricaoCompleta: string;
  images: string[];
  likes: number;
  views: number;
};

import minhaFoto from './assets/minha-foto.jpeg';
import p1Capa from './assets/p1-capa.webp';
import p1Img1 from './assets/p1-img1.png';
import p1Img2 from './assets/p1-img2.png';
import p1Img3 from './assets/p1-img3.png';
import p1Img4 from './assets/p1-img4.png';
import p1Img5 from './assets/p1-img5.png';
import p1Img6 from './assets/p1-img6.png';
import p1Img7 from './assets/p1-img7.png';
import p1Img8 from './assets/p1-img8.png';
import p2Capa from './assets/p2-capa.png';
import p2Img1 from './assets/p2-img1.png';
import p2Img2 from './assets/p2-img2.png';
import p2Img3 from './assets/p2-img3.png';
import p2Img4 from './assets/p2-img4.png';
import p2Img5 from './assets/p2-img5.png';
import p2Img6 from './assets/p2-img6.png';
import p2Img7 from './assets/p2-img7.png';
import p2Img8 from './assets/p2-img8.png';
import p3Capa from './assets/p3-capa.png';
import p3Img1 from './assets/p3-img1.png';
import p3Img2 from './assets/p3-img2.png';
import p3Img3 from './assets/p3-img3.png';
import p3Img4 from './assets/p3-img4.png';
import p3Img5 from './assets/p3-img5.png';
import p4Capa from './assets/p4-capa.png';
import p4Img1 from './assets/p4-img1.png';
import p4Img2 from './assets/p4-img2.png';
import p4Img3 from './assets/p4-img3.png';
import p5Capa from './assets/p5-capa.png';
import p5Img1 from './assets/p5-img1.png';
import p5Img2 from './assets/p5-img2.png';
import p5Img3 from './assets/p5-img3.png';

function Reveal({ children, className = '', animation = 'reveal-up', delay = '' }: { children: React.ReactNode, className?: string, animation?: string, delay?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${animation} ${delay} ${isVisible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

function BackgroundLights() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#050505]">
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 blur-[120px] rounded-full animate-float" />
      <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-500/10 blur-[150px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] bg-blue-800/15 blur-[150px] rounded-full animate-float" style={{ animationDelay: '4s' }} />
    </div>
  );
}

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    if (menuAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [menuAberto]);

  const links = ['Sobre', 'Serviços', 'Portfolio', 'Pacotes'];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] backdrop-blur-xl border-b border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl tracking-tighter font-serif">
            <span className="font-bold text-white">Alex Santos</span>
            <span className="text-blue-400 font-light italic"> | Designer Digital</span>
          </div>
          
          {!menuAberto && (
            <button className="md:hidden text-white p-2" onClick={() => setMenuAberto(true)}>
              <Menu size={32} />
            </button>
          )}

          <nav className="hidden md:flex items-center gap-8">
            {links.map((item) => (
              <a key={item} href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors">
                {item}
              </a>
            ))}
            <a href="#orcamento" className="bg-blue-600 px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest text-white hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]">
              Quero um orçamento
            </a>
          </nav>
        </div>
      </header>

      <div className={`fixed inset-0 w-full h-screen z-[150] flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-500 ease-in-out ${menuAberto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} style={{ background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
        <button className="absolute top-6 right-6 text-white p-2 hover:rotate-90 transition-transform duration-300" onClick={() => setMenuAberto(false)}>
          <X size={35} strokeWidth={2.5} />
        </button>
        {links.map((item, i) => (
          <a key={item} href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} onClick={() => setMenuAberto(false)} className={`text-2xl font-black uppercase tracking-[0.2em] text-white hover:text-blue-400 transition-all duration-300 transform ${menuAberto ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${i * 100}ms` }}>
            {item}
          </a>
        ))}
        <a href="#orcamento" onClick={() => setMenuAberto(false)} className={`mt-4 bg-blue-600 px-10 py-4 rounded-full text-sm font-black uppercase tracking-widest text-white shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all duration-500 ${menuAberto ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
          Quero um orçamento
        </a>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
      <Reveal animation="reveal-up" className="relative z-10 max-w-4xl mx-auto">
       <h1 className="text-5xl md:text-8xl font-serif italic text-white leading-[1.1] mb-6">
  Transformo ideias em <br/>
  <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-text">
    designs incríveis.
  </span>
</h1>
        <p className="text-neutral-400 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
          Designer Digital focado em criar experiências visuais únicas para marcas e redes sociais. Identidades visuais, social media e design estratégico.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="#orcamento" className="w-full md:w-auto bg-blue-600 text-white px-10 py-5 rounded-full font-black uppercase tracking-[0.15em] text-xs hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
            Dar um upgrade na minha marca
          </a>
          <a href="#portfolio" className="w-full md:w-auto bg-transparent border border-white/20 text-white px-10 py-5 rounded-full font-black uppercase tracking-[0.15em] text-xs hover:bg-white/5 hover:border-white/40 transition-all">
            Ver projetos reais
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section className="pt-32 border-t border-white/5 relative flex flex-col" id="sobre">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 px-6 relative z-10">
        <Reveal animation="reveal-left" className="flex-1 w-full max-w-md relative group">
          <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full group-hover:bg-cyan-500/30 transition-all duration-700 animate-float" />
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <img src={minhaFoto} alt="Alexandre Santos" className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100" />
          </div>
        </Reveal>
        
        <Reveal animation="reveal-right" className="flex-1 text-center md:text-left relative z-10">
          <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black mb-4 block">Sobre Mim</span>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-4 leading-tight">
            Muito prazer, sou o <br/><span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent font-bold">Alexandre Santos</span>
          </h2>
          <h3 className="text-xl text-neutral-300 font-medium mb-8">Designer Digital focado em Estratégia Visual e Social Media</h3>
          <p className="text-neutral-400 leading-relaxed text-lg mb-6">
            Acredito que o design vai muito além da estética: é sobre resolver problemas, contar histórias e criar conexões reais. Minha missão é transformar a essência da sua marca em experiências visuais que não apenas encantam, mas também <strong className="text-white">convertem</strong>.
          </p>
          <p className="text-neutral-400 leading-relaxed text-lg mb-10">
            Com foco em identidades visuais profissionais e estratégias de conteúdo para redes sociais, eu ajudo empreendedores e empresas a se destacarem no mercado digital de forma autêntica e estratégica.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-12">
            {['Design Digital', 'Social Media', 'Web Design', 'Identidade Visual'].map((skill) => (
              <span key={skill} className="bg-white/5 border border-blue-500/30 text-blue-300 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                {skill}
              </span>
            ))}
          </div>
          <a href="#contato" className="inline-block border-b-2 border-blue-400 text-white font-bold pb-1 hover:text-blue-400 transition-colors">
            Vamos tomar um café virtual? →
          </a>
        </Reveal>
      </div>

      <div className="w-full bg-gradient-to-r from-blue-900 via-blue-600 to-cyan-600 text-white py-6 mt-32 overflow-hidden flex whitespace-nowrap border-y border-white/10 relative z-20 shadow-[0_0_50px_rgba(37,99,235,0.2)]">
        <div className="animate-scroll flex items-center text-sm md:text-base font-black uppercase tracking-[0.3em] w-max">
          <span className="mx-8">DESIGN DIGITAL</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">SOCIAL MEDIA</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">WEB DESIGN</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">BRANDING</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">ALTO PADRÃO</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">DESIGN DIGITAL</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">SOCIAL MEDIA</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">WEB DESIGN</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">BRANDING</span><span className="mx-8 opacity-50">•</span>
          <span className="mx-8">ALTO PADRÃO</span><span className="mx-8 opacity-50">•</span>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const servicos = [
    {
      id: 1,
      titulo: 'Post para Feed',
      descricao: 'Arte profissional para redes sociais, adaptada para o seu conteúdo e identidade visual.',
      preco: '55',
      detalhe: '',
      icone: <path d="M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586" />
    },
    {
      id: 2,
      titulo: 'Carrossel',
      descricao: 'Sequência de posts com continuidade visual e organização de conteúdo estratégico.',
      preco: '55',
      detalhe: '+ R$10 por página extra',
      icone: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>
    },
    {
      id: 3,
      titulo: 'Design Digital',
      descricao: 'Identidades visuais e projetos sob demanda com alto nível de detalhamento estratégico.',
      preco: '75',
      detalhe: 'Projetos com foco em posicionamento',
      icone: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    }
  ];

  return (
    <section className="py-32 px-6 relative" id="servicos">
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal animation="reveal-up" className="text-center mb-20">
          <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black block mb-4">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-4">Serviços de Design</h2>
          <p className="text-neutral-400">Soluções visuais estratégicas para elevar o nível da sua marca</p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-8">
          {servicos.map((servico, i) => (
            <Reveal key={servico.id} animation="reveal-up" delay={`delay-${(i + 1) * 100}`} className="h-full">
              <div className="h-full bg-white/[0.02] backdrop-blur-sm border border-white/5 p-10 rounded-[40px] hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-500 flex flex-col group relative overflow-hidden">
                <div className="w-16 h-16 rounded-full bg-blue-600/10 flex items-center justify-center mb-8 text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all duration-500 relative z-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {servico.icone}
                  </svg>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4 relative z-10">{servico.titulo}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-12 flex-grow relative z-10">{servico.descricao}</p>
                <div className="pt-8 border-t border-white/5 flex justify-between items-end mt-auto relative z-10">
                  <span className="text-[10px] uppercase font-black tracking-widest text-neutral-500 self-start">A partir de</span>
                  <div className="text-right">
                    <span className="text-4xl font-bold text-blue-400 leading-none">R$ {servico.preco}</span>
                    {servico.detalhe && <span className="block text-[10px] text-neutral-500 mt-2">{servico.detalhe}</span>}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [selected, setSelected] = useState<Projeto | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const projetos: Projeto[] = [
    { id: 1, titulo: 'Dra Joyce Macedo', categoria: 'Social Media', imagemCapa: p1Capa, descricaoCompleta: 'Carrosseis e identidade visual para Ginecologia e Obstetrícia.', images: [p1Capa, p1Img1, p1Img2, p1Img3, p1Img4, p1Img5, p1Img6, p1Img7, p1Img8], likes: 452, views: 3120 },
    { id: 2, titulo: 'Vivatti - Fisioterapia', categoria: 'Social Media', imagemCapa: p2Capa, descricaoCompleta: 'Cards e Carrosseis focados em Pilates e Fisioterapia.', images: [p2Capa, p2Img1, p2Img2, p2Img3, p2Img4, p2Img5, p2Img6, p2Img7, p2Img8], likes: 389, views: 2890 },
    { id: 3, titulo: 'Dra. Natália Nóbrega', categoria: 'Social Media', imagemCapa: p3Capa, descricaoCompleta: 'Design estratégico para Ginecologia e Obstetrícia.', images: [p3Capa, p3Img1, p3Img2, p3Img3, p3Img4, p3Img5], likes: 512, views: 4100 },
    { id: 4, titulo: 'Dr. Iago Marques', categoria: 'Social Media', imagemCapa: p4Capa, descricaoCompleta: 'Carrosseis informativos e autoridade para Nefrologia.', images: [p4Capa, p4Img1, p4Img2, p4Img3], likes: 645, views: 5200 },
    { id: 5, titulo: 'Paloma Gomes', categoria: 'Social Media', imagemCapa: p5Capa, descricaoCompleta: 'Design de alto padrão para Biomédica Esteta.', images: [p5Capa, p5Img1, p5Img2, p5Img3], likes: 378, views: 2680 }
  ];

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : 'unset';
  }, [selected]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleScroll = (dir: 'L' | 'R') => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir === 'L' ? -400 : 400, behavior: 'smooth' });
  };

  return (
    <section className="py-32 px-6 relative" id="portfolio">
      <Reveal animation="reveal-up" className="max-w-6xl mx-auto mb-20 text-center relative z-10">
        <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black block mb-4">Archive</span>
        <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-4">Meu Portfólio</h2>
        <p className="text-neutral-400">Confira projetos que transformaram a presença digital de marcas reais</p>
      </Reveal>
      <Reveal animation="reveal-up" delay="delay-200" className="relative max-w-7xl mx-auto z-10">
        <button onClick={() => handleScroll('L')} className="absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all">←</button>
        <div 
  ref={scrollRef} 
  className="flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-10 px-4 scroll-smooth"
  style={{ width: '100%', maxWidth: '100vw' }}
>
  {projetos.map((p) => (
    <div key={p.id} onClick={() => setSelected(p)} className="min-w-[85vw] md:min-w-[400px] snap-center group cursor-pointer">
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10">
                <img src={p.imagemCapa} className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100" alt={p.titulo} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
                <div className="absolute bottom-8 left-8 right-8 z-10">
                  <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-2">{p.categoria}</p>
                  <h3 className="text-2xl font-serif italic text-white">{p.titulo}</h3>
                  <div className="flex items-center gap-6 text-white/80 text-sm mt-4 font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <div className="flex items-center gap-2"><Heart className="w-4 h-4 text-cyan-400" /><span>{p.likes}</span></div>
                    <div className="flex items-center gap-2"><Eye className="w-4 h-4 text-blue-400" /><span>{p.views}</span></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => handleScroll('R')} className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all">→</button>
      </Reveal>

      {selected && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300" style={{ background: 'rgba(5,5,5,0.95)', backdropFilter: 'blur(15px)' }} onClick={() => setSelected(null)}>
          <button className="fixed top-6 right-6 z-[210] bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-2xl text-white hover:rotate-90 transition-transform shadow-[0_0_20px_rgba(37,99,235,0.5)]" onClick={() => setSelected(null)}>&times;</button>
          <div className="bg-[#0a0a0a] w-full max-w-4xl max-h-[90vh] rounded-[40px] overflow-y-auto relative border border-white/10 shadow-2xl no-scrollbar" onClick={e => e.stopPropagation()}>
            <div className="p-10 md:p-16 border-b border-white/5">
              <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em]">{selected.categoria}</span>
              <h2 className="text-3xl md:text-5xl font-serif italic mt-4 mb-6 text-white">{selected.titulo}</h2>
              <p className="text-neutral-400 text-lg">{selected.descricaoCompleta}</p>
            </div>
            <div className="p-6 md:p-12 flex flex-col gap-8">
              {selected.images.map((img: string, i: number) => (
                <img key={i} src={img} className="w-full rounded-2xl border border-white/5" alt={`Detail ${i}`} />
              ))}
            </div>
            <div className="p-12 text-center bg-white/[0.02]">
              <button onClick={() => setSelected(null)} className="bg-white text-black px-12 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all">Voltar para Galeria</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function CarouselPricing() {
  const [slides, setSlides] = useState(3);
  const valorTotal = 55 + (slides > 1 ? (slides - 1) * 10 : 0);

  return (
    <section className="py-32 px-6 border-y border-white/5 relative" id="carrossel">
      <Reveal animation="reveal-up" className="max-w-5xl mx-auto bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl relative z-10">
        <div className="flex-1 p-10 md:p-16">
          <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black block mb-4">Calculadora</span>
          <h2 className="text-4xl font-serif italic text-white mb-6">Carrossel Estratégico</h2>
          <p className="text-neutral-400 leading-relaxed mb-8">
            Engaje sua audiência com carrosséis dinâmicos. Design fluido e focado em retenção para o seu perfil.
          </p>
          <ul className="space-y-4 text-neutral-300 font-medium text-sm">
            <li className="flex items-center gap-3"><span className="text-blue-400">✓</span> Capa magnética inclusa</li>
            <li className="flex items-center gap-3"><span className="text-blue-400">✓</span> Design contínuo entre slides</li>
            <li className="flex items-center gap-3"><span className="text-blue-400">✓</span> Foco em conversão</li>
          </ul>
        </div>
        <div className="w-full md:w-[380px] bg-white/[0.03] p-10 md:p-16 border-t md:border-t-0 md:border-l border-white/10 flex flex-col items-center justify-center text-center">
          <h3 className="text-neutral-400 text-sm font-bold uppercase tracking-widest mb-8">Quantidade de slides</h3>
          <div className="flex items-center gap-8 mb-10">
            <button onClick={() => slides > 1 && setSlides(slides - 1)} disabled={slides === 1} className="w-12 h-12 rounded-full border border-blue-500 text-blue-500 flex items-center justify-center text-xl hover:bg-blue-600 hover:text-white hover:border-blue-600 disabled:border-white/10 transition-all">-</button>
            <span className="text-5xl font-black text-white w-12 text-center">{slides}</span>
            <button onClick={() => slides < 10 && setSlides(slides + 1)} disabled={slides === 10} className="w-12 h-12 rounded-full border border-blue-500 text-blue-500 flex items-center justify-center text-xl hover:bg-blue-600 hover:text-white hover:border-blue-600 disabled:border-white/10 transition-all">+</button>
          </div>
          <div className="w-full bg-black/40 p-6 rounded-2xl border border-white/5 flex justify-between items-center mb-6">
            <span className="text-neutral-500 text-xs font-bold uppercase">Total:</span>
            <strong className="text-3xl font-black text-blue-400">R$ {valorTotal}</strong>
          </div>
          <span className="text-[10px] text-neutral-500 uppercase tracking-widest">R$55 + R$10 por slide extra</span>
        </div>
      </Reveal>
    </section>
  );
}

function Packages() {
  const pacotes = [
    { id: 1, titulo: 'Plano Start', preco: '220', periodo: '/mês', descricao: 'Essencial para consistência', gradient: 'from-[#1e40af] to-[#3b82f6]', icon: Sparkles, features: ['Briefing enviado pelo cliente', '4 artes por mês', '1 carrossel incluso', 'Até 4 dias úteis', '1 revisão por design'], isPopular: false },
    { id: 2, titulo: 'Plano Pro', preco: '420', periodo: '/mês', descricao: 'Foco em autoridade e escala', gradient: 'from-[#2563eb] to-[#06b6d4]', icon: Zap, features: ['Briefing enviado pelo cliente', '8 artes por mês', '2 carrosséis inclusos', 'Até 6 dias úteis', '2 revisões por design'], isPopular: true },
    { id: 3, titulo: 'Plano Premium', preco: '720', periodo: '/mês', descricao: 'Presença digital completa', gradient: 'from-[#0891b2] to-[#10b981]', icon: Crown, features: ['Briefing enviado pelo cliente', '12 artes por mês', '3 carrosséis inclusos', 'Até 8 dias úteis', 'Revisões ilimitadas'], isPopular: false }
  ];

  return (
    <section className="py-32 px-6 relative" id="pacotes">
      <Reveal animation="reveal-up" className="max-w-6xl mx-auto text-center mb-20 relative z-10">
        <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black block mb-4">Assinatura</span>
        <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-4">Pacotes Mensais</h2>
        <p className="text-neutral-400">Design estratégico para marcas protagonistas</p>
      </Reveal>
      <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto items-stretch relative z-10">
        {pacotes.map((p, i) => {
          const IconComponent = p.icon;
          return (
            <Reveal key={p.id} animation="reveal-up" delay={`delay-${(i + 1) * 100}`} className="w-full max-w-[340px] flex">
              <div className={`w-full relative bg-white/[0.03] backdrop-blur-md border rounded-[40px] flex flex-col transition-all duration-500 ease-out hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(37,99,235,0.2)] ${p.isPopular ? 'border-blue-500/50' : 'border-white/10 hover:border-blue-500/30'}`}>
                <div className={`bg-gradient-to-br ${p.gradient} p-8 text-white relative`}>
                  {p.isPopular && <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-md text-[10px] font-black uppercase px-4 py-1.5 rounded-full">Destaque</div>}
                  <div className="flex items-center gap-3 mb-4"><IconComponent className="w-8 h-8 opacity-90" /><h3 className="text-2xl font-bold font-serif italic">{p.titulo}</h3></div>
                  <p className="text-white/80 text-sm mb-6 font-medium">{p.descricao}</p>
                  <div className="flex items-baseline gap-1"><span className="text-4xl font-black">R$ {p.preco}</span><span className="text-white/70 font-medium">{p.periodo}</span></div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <ul className="space-y-4 mb-10 flex-grow">
                    {p.features.map((feat, idx) => (
                      <li key={idx} className={`flex items-start gap-3 text-sm ${idx === 0 ? 'text-blue-300 font-bold' : 'text-neutral-300'}`}>
                        <svg className={`w-5 h-5 shrink-0 mt-0.5 ${idx === 0 ? 'text-blue-300' : 'text-cyan-400'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => window.open(`https://wa.me/5585985443816?text=Olá Alex! Quero o ${p.titulo}`, "_blank")} className={`w-full py-4 rounded-full font-black uppercase tracking-widest text-[11px] transition-all ${p.isPopular ? 'bg-white text-blue-600' : 'bg-blue-600 text-white hover:bg-blue-500'}`}>Selecionar Plano</button>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal animation="reveal-up" className="max-w-6xl mx-auto text-center mt-12 opacity-50">
        <p className="text-blue-300 text-[10px] font-bold uppercase tracking-[0.2em]">
          * A entrega é realizada mediante o envio do briefing pelo cliente.
        </p>
      </Reveal>
    </section>
  );
}

function BudgetForm() {
  const [servico, setServico] = useState<"Arte Avulsa" | "Carrossel" | "Pacote">("Arte Avulsa");
  const [quantidade, setQuantidade] = useState(1);
  const [pacoteSel, setPacoteSel] = useState("Pacote Padrão");
  const [contato, setContato] = useState("");

  const total = useMemo(() => {
    if (servico === "Arte Avulsa") return quantidade * 55;
    if (servico === "Carrossel") return 55 + (quantidade > 1 ? (quantidade - 1) * 10 : 0);
    if (servico === "Pacote") return pacoteSel === "Pacote Básico" ? 220 : pacoteSel === "Pacote Padrão" ? 420 : 720;
    return 0;
  }, [servico, quantidade, pacoteSel]);

  const enviar = () => {
    if (!contato) { alert("Informe seu contato!"); return; }
    const detalhes = servico === "Pacote" ? `Plano: ${pacoteSel}` : `Qtd: ${quantidade}`;
    const msg = `Olá Alex! Solicito um orçamento:\n\nServiço: ${servico}\n${detalhes}\nContato: ${contato}\nTotal: R$ ${total}`;
    window.open(`https://wa.me/5585985443816?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section className="py-32 px-6" id="orcamento">
      <Reveal animation="reveal-up" className="max-w-xl mx-auto bg-white/[0.02] backdrop-blur-md border border-white/10 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
        <div className="text-center mb-10"><h2 className="text-3xl md:text-4xl font-serif italic text-white mb-4">Solicite seu Upgrade</h2><p className="text-neutral-400 text-sm">Preencha e receba um orçamento personalizado.</p></div>
        <div className="space-y-8">
          <div>
            <label className="block text-white text-xs font-bold uppercase tracking-widest mb-4">Serviço</label>
            <div className="flex flex-col md:flex-row gap-3">
              {(["Arte Avulsa", "Carrossel", "Pacote"] as const).map(t => (
                <button key={t} onClick={() => setServico(t)} className={`flex-1 py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${servico === t ? 'bg-blue-600 border-blue-600 text-white' : 'bg-transparent border-white/10 text-neutral-400'}`}>{t}</button>
              ))}
            </div>
          </div>
          {servico === "Pacote" ? (
            <select value={pacoteSel} onChange={e => setPacoteSel(e.target.value)} className="w-full bg-black/50 border border-white/10 text-white p-5 rounded-2xl outline-none">
              <option value="Pacote Básico">Plano Start - R$ 220</option>
              <option value="Pacote Padrão">Plano Pro - R$ 420</option>
              <option value="Pacote Premium">Plano Premium - R$ 720</option>
            </select>
          ) : (
            <input type="number" min="1" max="10" value={quantidade} onChange={e => setQuantidade(Math.min(10, Number(e.target.value)))} className="w-full bg-black/50 border border-white/10 text-white p-5 rounded-2xl outline-none" />
          )}
          <input type="text" placeholder="Seu WhatsApp ou E-mail" value={contato} onChange={e => setContato(e.target.value)} className="w-full bg-black/50 border border-white/10 text-white p-5 rounded-2xl outline-none placeholder:text-neutral-600" />
          <div className="bg-blue-600/10 border border-blue-500/30 p-6 rounded-2xl flex justify-between items-center"><span className="text-blue-400 text-xs font-bold uppercase">Investimento:</span><strong className="text-3xl font-black text-blue-400">R$ {total}</strong></div>
          <button onClick={enviar} className="w-full bg-blue-600 text-white py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.4)]">Chamar no WhatsApp</button>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10" id="contato">
      <div className="bg-black py-24 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-16 mb-20">
          <div className="max-w-sm">
            <div className="text-2xl font-serif mb-6"><span className="font-bold text-white">Alex Santos</span><span className="text-blue-400 font-light italic"> | Designer Digital</span></div>
            <p className="text-neutral-400 leading-relaxed text-sm">Design estratégico que converte e encanta. Criando soluções visuais de alto padrão para marcas protagonistas.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Navegação</h4>
            {['Serviços', 'Portfólio', 'Pacotes', 'Orçamento'].map(l => (
              <a key={l} href={`#${l.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`} className="text-neutral-500 hover:text-blue-400 transition-colors text-sm">{l}</a>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Social</h4>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/alexsantosdesign/" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-blue-400 text-[10px] font-black tracking-widest uppercase">Instagram</a>
              <a href="https://www.behance.net/alexandreds" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-blue-400 text-[10px] font-black tracking-widest uppercase">Behance</a>
              <a href="https://www.linkedin.com/in/alexandredsg/" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-blue-400 text-[10px] font-black tracking-widest uppercase">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black border-t border-white/5 py-10 text-center">
        <p className="text-neutral-600 text-[10px] uppercase font-black tracking-widest">&copy; {new Date().getFullYear()} Alex Santos. Designer Digital.</p>
      </div>
    </footer>
  );
}

function PortfolioPage() {
  const projetos = [
    { id: 1, titulo: 'Dra Joyce Macedo', categoria: 'Social Media', imagemCapa: p1Capa, likes: 452, views: 3120 },
    { id: 2, titulo: 'Vivatti - Fisioterapia', categoria: 'Social Media', imagemCapa: p2Capa, likes: 389, views: 2890 },
    { id: 3, titulo: 'Dra. Natália Nóbrega', categoria: 'Social Media', imagemCapa: p3Capa, likes: 512, views: 4100 },
    { id: 4, titulo: 'Dr. Iago Marques', categoria: 'Social Media', imagemCapa: p4Capa, likes: 645, views: 5200 },
    { id: 5, titulo: 'Paloma Gomes', categoria: 'Social Media', imagemCapa: p5Capa, likes: 378, views: 2680 }
  ];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="pt-32 pb-20 px-6 min-h-screen bg-[#050505]">
      <Reveal animation="reveal-up" className="max-w-6xl mx-auto text-center mb-20">
        <span className="text-blue-400 uppercase tracking-[0.3em] text-[10px] font-black block mb-4">Showcase</span>
        <h1 className="text-5xl md:text-7xl font-serif italic text-white mb-6">Galeria de <span className="text-blue-500">Projetos</span></h1>
        <p className="text-neutral-400 max-w-2xl mx-auto">Exploração visual de marcas que buscam excelência e posicionamento estratégico no digital.</p>
      </Reveal>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projetos.map((p, i) => (
          <Reveal key={p.id} animation="reveal-up" delay={`delay-${(i % 3) * 100}`}>
            <div className="group cursor-pointer relative">
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/5 transition-all duration-700 group-hover:border-blue-500/50 group-hover:scale-[1.02]">
                <img src={p.imagemCapa} className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" alt={p.titulo} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute bottom-8 left-8 right-8 z-10">
                  <span className="text-cyan-400 text-[10px] font-black uppercase tracking-widest mb-2 block">{p.categoria}</span>
                  <h3 className="text-2xl font-serif italic text-white mb-4">{p.titulo}</h3>
                  <div className="flex items-center gap-5 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-2 text-white/70 text-xs"><Heart size={14} className="text-blue-500" /> {p.likes}</div>
                    <div className="flex items-center gap-2 text-white/70 text-xs"><Eye size={14} className="text-cyan-400" /> {p.views}</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal animation="reveal-up" className="mt-24 text-center border-t border-white/5 pt-20">
        <h2 className="text-3xl font-serif italic text-white mb-8 font-light">Pronto para elevar o nível da sua marca?</h2>
        <a href="https://wa.me/5585985443816" target="_blank" className="inline-block bg-blue-600 text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-xs hover:bg-blue-500 transition-all shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:scale-105">
          Iniciar meu projeto agora
        </a>
      </Reveal>
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <div className="text-neutral-100 min-h-screen font-sans selection:bg-blue-500/30 selection:text-blue-300 relative z-0 bg-[#050505]">
        <BackgroundLights />
        <Header />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Services />
              <Portfolio />
              <CarouselPricing />
              <Packages />
              <BudgetForm />
            </>
          } />
          <Route path="/portfolio" element={<PortfolioPage />} />
        </Routes>

        <Footer />

        <SpeedInsights />

<style>{`
  /* 1. Reset Total - Ocupar a tela toda sem medo */
  html, body { 
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    background-color: #050505;
    scroll-behavior: smooth;
  }

  #root {
    width: 100%;
    margin: 0;
    padding: 0;
  }


  section {
    width: 100%;
    position: relative;
    overflow: hidden; /* Corta o que sobrar das luzes e animações */
  }


  .max-w-6xl, .max-w-7xl, .max-w-5xl {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
  }


  .reveal { 
    opacity: 0; 
    transition: all 1s cubic-bezier(0.5, 0, 0, 1); 
    width: 100%; /* Garante que o container da animação não encolha */
  }
  .reveal.visible { opacity: 1; transform: translate(0, 0); }
  .reveal-up { transform: translateY(40px); }


  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }


  @keyframes gradient-text {
    0% { background-position: 0% center; }
    50% { background-position: 100% center; }
    100% { background-position: 0% center; }
  }
  .animate-gradient-text { animation: gradient-text 6s ease infinite; }

  @keyframes pulse-slow {
    0%, 100% { opacity: 0.1; transform: scale(1); }
    50% { opacity: 0.3; transform: scale(1.15); }
  }
  .animate-pulse-slow { animation: pulse-slow 10s ease-in-out infinite; }
  @keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.animate-scroll {
  display: flex;
  width: max-content;
  animation: scroll 20s linear infinite;
}

.animate-scroll:hover {
  animation-play-state: paused;
}
`}</style>
      </div>
    </Router>
  );
}