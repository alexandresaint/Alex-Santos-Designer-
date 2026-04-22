import { useState } from 'react';
import './CarouselPricing.css';

export default function CarouselPricing() {
  const [slides, setSlides] = useState(3);
  

  const valorTotal = 55 + (slides > 1 ? (slides - 1) * 10 : 0);

  const diminuirSlides = () => {
    if (slides > 1) setSlides(slides - 1);
  };

  const aumentarSlides = () => {
    if (slides < 10) setSlides(slides + 1);
  };

  return (
    <section className="carousel-section" id="carrossel">
      <div className="carousel-container">
        <div className="carousel-info">
          <h2>Carrossel Interativo</h2>
          <p>
            Engaje sua audiência com carrosséis dinâmicos. 
            O valor ajusta automaticamente conforme a quantidade de slides que você precisa.
          </p>
          <ul className="carousel-features">
            <li>✓ Capa estratégica inclusa</li>
            <li>✓ Design contínuo entre os slides</li>
            <li>✓ Formato otimizado para redes sociais</li>
          </ul>
        </div>

        <div className="carousel-calculator">
          <h3>Quantos slides?</h3>
          
          <div className="counter-controls">
            <button onClick={diminuirSlides} disabled={slides === 1} className="btn-counter">-</button>
            <span className="slide-count">{slides}</span>
            <button onClick={aumentarSlides} disabled={slides === 10} className="btn-counter">+</button>
          </div>
          
          <div className="carousel-total">
            <span>Valor do Carrossel:</span>
            <strong>R$ {valorTotal}</strong>
          </div>

          <span className="carousel-info-extra">
            Cálculo: R$55 (capa) + R$10 por slide adicional
          </span>
        </div>
      </div>
    </section>
  );
}