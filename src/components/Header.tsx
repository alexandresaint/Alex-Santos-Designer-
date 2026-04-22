import { useState } from 'react';
import './Header.css';

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="header">
      <div className="logo" style={{ fontSize: '1.2rem' }}>
        <span className="font-bold" style={{ color: 'var(--text-dark)' }}>Alex Santos</span>{' '}
        <span className="text-blue">| Designer Digital</span>
      </div>
      
      <button 
        className="menu-toggle" 
        onClick={() => setMenuAberto(!menuAberto)}
        aria-label="Abrir menu"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {menuAberto ? (
            <path d="M18 6L6 18M6 6l12 12"></path>
          ) : (
            <path d="M3 12h18M3 6h18M3 18h18"></path>
          )}
        </svg>
      </button>
      
      <nav className={`nav-links ${menuAberto ? 'active' : ''}`}>
        <a href="#sobre" onClick={() => setMenuAberto(false)}>Sobre Mim</a>
        <a href="#servicos" onClick={() => setMenuAberto(false)}>Serviços</a>
        <a href="#portfolio" onClick={() => setMenuAberto(false)}>Portfólio</a>
        <a href="#pacotes" onClick={() => setMenuAberto(false)}>Pacotes</a>
        <a href="#orcamento" onClick={() => setMenuAberto(false)}>Orçamento</a>
        <a href="#contato" onClick={() => setMenuAberto(false)}>Contato</a>
        
        <a href="#orcamento" className="btn-primary mobile-btn" onClick={() => setMenuAberto(false)} style={{ textDecoration: 'none', textAlign: 'center' }}>
          Quero um orçamento
        </a>
      </nav>
      
      <a href="#orcamento" className="btn-primary desktop-btn" style={{ textDecoration: 'none' }}>
        Quero um orçamento
      </a>
    </header>
  );
}