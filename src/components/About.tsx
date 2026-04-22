import './About.css';
import minhaFoto from '../assets/minha-foto.jpeg';

export default function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about-container">
        <div className="about-image">
            

          <img 
            src={minhaFoto}
            alt="Alexandre Santos - Designer Digital" 
          />
        </div>
        
        <div className="about-content">
          <h2 className="section-title">Muito prazer, sou o <span className="text-blue">Alexandre Santos</span></h2>
          <h3 className="section-subtitle">Especialista em UI/UX, Web Design e Social Media</h3>
          
          <p>
            Acredito que o design vai muito além da estética: é sobre resolver problemas, contar histórias e criar conexões reais. Minha missão é transformar a essência da sua marca em experiências visuais que não apenas encantam, mas também <strong>convertem</strong>.
          </p>
          <p>
            Com foco em interfaces limpas, identidades visuais profissionais e estratégias de conteúdo para redes sociais, eu ajudo empreendedores e empresas a se destacarem no mercado digital de forma autêntica e estratégica.
          </p>
          
          <div className="about-skills">
            <span>UI/UX Design</span>
            <span>Social Media</span>
            <span>Web Design</span>
            <span>Estratégia Visual</span>
          </div>

          <a href="#contato" className="btn-primary" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none' }}>
            Vamos tomar um café virtual?
          </a>
        </div>
      </div>
    </section>
  );
}