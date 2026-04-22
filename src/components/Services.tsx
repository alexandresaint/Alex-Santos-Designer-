import './Services.css';

export default function Services() {
  const servicos = [
    {
      id: 1,
      titulo: 'Post para Feed',
      descricao: 'Arte profissional para redes sociais, adaptada para o seu conteúdo e identidade visual.',
      preco: '55',
      detalhe: '',
      icone: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue">
          <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
          <path d="M2 2l7.586 7.586"></path>
          <circle cx="11" cy="11" r="2"></circle>
        </svg>
      )
    },
    {
      id: 2,
      titulo: 'Carrossel',
      descricao: 'Sequência de posts com continuidade visual e organização de conteúdo.',
      preco: '55',
      detalhe: '+ R$10 por página extra',
      icone: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
      )
    },
    {
      id: 3,
      titulo: 'Design Especial',
      descricao: 'Artes mais elaboradas para campanhas, lançamentos ou conteúdos diferenciados.',
      preco: '75',
      detalhe: 'Projetos com maior nível de detalhe e personalização',
      icone: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      )
    }
  ];

  return (
    <section className="services-section" id="servicos">
      <div className="section-header">
        <h2>Nossos Serviços</h2>
        <p>Escolha entre nossas opções de design para redes sociais</p>
      </div>

      <div className="services-grid">
        {servicos.map((servico) => (
          <div className="service-card" key={servico.id}>
            <div className="icon-wrapper">
              {servico.icone}
            </div>
            <h3>{servico.titulo}</h3>
            <p className="description">{servico.descricao}</p>
            <div className="price-wrapper">
  <span className="unit">a partir de</span>
  <span className="price">R$ {servico.preco}</span>
</div>
            {servico.detalhe && (
              <span className="extra-info">{servico.detalhe}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}