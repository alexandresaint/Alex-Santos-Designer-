import './Packages.css';

export default function Packages() {
  const pacotes = [
    {
      id: 1,
      titulo: 'Pacote Básico',
      preco: '220',
      features: [
        '4 artes por mês',
        '1 carrossel (capa + páginas extras)',
        'Baseado em briefing do cliente',
        'Entrega em até 4 dias úteis',
        '1 revisão por design'
      ],
      isPopular: false
    },
    {
      id: 2,
      titulo: 'Pacote Padrão',
      preco: '420',
      features: [
        '8 artes por mês',
        '2 carrosséis (capa + páginas extras)',
        'Baseado em briefing do cliente',
        'Entrega em até 6 dias úteis',
        '2 revisões por design'
      ],
      isPopular: true
    },
    {
      id: 3,
      titulo: 'Pacote Premium',
      preco: '720',
      features: [
        '12 artes por mês',
        '3 carrosséis (capa + páginas extras)',
        'Baseado em briefing do cliente',
        'Entrega em até 8 dias úteis',
        '2 revisões por design'
      ],
      isPopular: false
    }
  ];

  const contratarPacote = (titulo: string) => {
    const mensagem = `Olá! Desejo contratar o ${titulo}`;
    const url = `https://wa.me/5585985443816?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  };

  return (
    <section className="packages-section" id="pacotes">
      
      <div className="section-header">
        <h2>Pacotes Mensais</h2>
        <p>Serviços de design sob demanda, com base nas suas referências e briefing</p>

        <p className="prazo-info">
          O prazo de entrega começa após o envio completo do briefing e materiais necessários.
        </p>
      </div>

      <div className="packages-grid">
        {pacotes.map((pacote) => (
          <div 
            className={`package-card ${pacote.isPopular ? 'popular' : ''}`} 
            key={pacote.id}
          >
            {pacote.isPopular && (
              <div className="popular-badge">Mais popular</div>
            )}
            
            <div className="package-header">
              <h3>{pacote.titulo}</h3>
              <div className="package-price">
                <span className="price-value">R$ {pacote.preco}</span>
                <span className="price-unit">/mês</span>
              </div>
            </div>

            <ul className="package-features">
              {pacote.features.map((feature, index) => (
                <li key={index}>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="check-icon"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              className={pacote.isPopular ? 'btn-primary' : 'btn-outline'}
              onClick={() => contratarPacote(pacote.titulo)}
            >
              Contratar
            </button>
          </div>
        ))}
      </div>

      <div className="packages-footer">
        <small>
          * A contagem do prazo inicia após o envio completo do briefing. 
          Atrasos no envio podem impactar a data final.
        </small>
      </div>

    </section>
  );
}