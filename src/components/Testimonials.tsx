import './Testimonials.css';

export default function Testimonials() {
  const depoimentos = [
    {
      id: 1,
      nome: 'Juliana Costa',
      empresa: 'Clínica Sorrir',
      texto: 'O Alex transformou a identidade da nossa clínica. O engajamento no Instagram dobrou no primeiro mês de pacote. Profissional super atencioso e criativo!'
    },
    {
      id: 2,
      nome: 'Roberto Mendes',
      empresa: 'Tech Solutions',
      texto: 'Precisávamos de uma Landing Page com urgência. O resultado ficou incrivelmente moderno, limpo e, o mais importante, está convertendo muitos leads.'
    },
    {
      id: 3,
      nome: 'Mariana Silva',
      empresa: 'E-commerce Moda',
      texto: 'Achei que meu feed estava bom, até ver as artes do Alex. O design dos carrosséis tem prendido a atenção dos nossos clientes de uma forma absurda.'
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="section-header">
        <h2>O que dizem sobre meu trabalho</h2>
        <p>A satisfação dos meus clientes é a melhor prova do meu compromisso</p>
      </div>

      <div className="testimonials-grid">
        {depoimentos.map((dep) => (
          <div className="testimonial-card" key={dep.id}>
            <div className="stars">
              ★★★★★
            </div>
            <p className="testimonial-text">"{dep.texto}"</p>
            <div className="testimonial-author">
              <strong>{dep.nome}</strong>
              <span>{dep.empresa}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}