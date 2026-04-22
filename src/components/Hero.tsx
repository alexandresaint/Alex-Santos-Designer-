import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <h1>
        Eleve o nível visual da <br/><span className="text-blue">sua marca</span>
      </h1>
      
      <p>
        Design estratégico que transforma seguidores em clientes. <br/>
        Profissionalize suas redes sociais e destaque-se no mercado digital.
      </p>
      
      <div className="hero-buttons">
        <a href="#orcamento" className="btn-primary" style={{ textDecoration: 'none' }}>
          Dar um upgrade na minha marca
        </a>
        <a href="#portfolio" className="btn-outline" style={{ textDecoration: 'none' }}>
          Ver projetos reais
        </a>
      </div>
      
      <div className="scroll-down">
        <span>Conheça as soluções</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </section>
  );
}