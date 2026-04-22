import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo" style={{ fontSize: '1.4rem', fontFamily: 'serif', marginBottom: '10px' }}>
            <span className="font-bold" style={{ color: 'var(--white)' }}>Alex Santos</span>{' '}
            <span className="text-blue">| Designer Digital</span>
          </div>
          <p>Transformando ideias em designs que convertem e encantam. Especialista em UI/UX e Social Media.</p>
        </div>
        
        <div className="footer-links">
          <h4>Links Rápidos</h4>
          <a href="#servicos">Serviços</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#pacotes">Pacotes</a>
          <a href="#orcamento">Orçamento</a>
        </div>
        
        <div className="footer-contact">
          <h4>Contato</h4>
          <p>WhatsApp: (85) 98544-3816</p>
          <div className="social-links">
            <a href="https://www.instagram.com/alexsantosdesign/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.behance.net/alexandreds" target="_blank" rel="noreferrer">Behance</a>
            <a href="https://www.linkedin.com/in/alexandredsg/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Alex Santos. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}