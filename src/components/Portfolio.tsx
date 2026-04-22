import { useRef, useState, useEffect } from 'react';
import './Portfolio.css';
import p1Capa from '../assets/p1-capa.webp'
import p1Img1 from '../assets/p1-img1.png'
import p1Img2 from '../assets/p1-img2.png'
import p1Img3 from '../assets/p1-img3.png'
import p1Img4 from '../assets/p1-img4.png'
import p1Img5 from '../assets/p1-img5.png'
import p1Img6 from '../assets/p1-img6.png'
import p1Img7 from '../assets/p1-img7.png'
import p1Img8 from '../assets/p1-img8.png'
import p2Capa from '../assets/p2-capa.png'
import p2Img1 from '../assets/p2-img1.png'
import p2Img2 from '../assets/p2-img2.png'
import p2Img3 from '../assets/p2-img3.png'
import p2Img4 from '../assets/p2-img4.png'
import p2Img5 from '../assets/p2-img5.png'
import p2Img6 from '../assets/p2-img6.png'
import p2Img7 from '../assets/p2-img7.png'
import p2Img8 from '../assets/p2-img8.png'
import p3Capa from '../assets/p3-capa.png'
import p3Img1 from '../assets/p3-img1.png'
import p3Img2 from '../assets/p3-img2.png'
import p3Img3 from '../assets/p3-img3.png'
import p3Img4 from '../assets/p3-img4.png'
import p3Img5 from '../assets/p3-img5.png'
import p4Capa from '../assets/p4-capa.png'
import p4Img1 from '../assets/p4-img1.png'
import p4Img2 from '../assets/p4-img2.png'
import p4Img3 from '../assets/p4-img3.png'
import p5Capa from '../assets/p5-capa.png'
import p5Img1 from '../assets/p5-img1.png'
import p5Img2 from '../assets/p5-img2.png'
import p5Img3 from '../assets/p5-img3.png'

type Projeto = {
  id: number;
  titulo: string;
  categoria: string;
  imagemCapa: string;
  descricaoCompleta: string;
  imagensProjeto: string[]; 
};

export default function Portfolio() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [projetoAberto, setProjetoAberto] = useState<Projeto | null>(null);


const projetos: Projeto[] = [
  {
    id: 1,
    titulo: 'Dra Joyce Macedo - Ginecologista e Obstetra',
    categoria: 'Social Media',
    imagemCapa: p1Capa,
    descricaoCompleta: 'Carrosseis feitos para a Dra. Joyce Macedo',
    imagensProjeto: [p1Capa, p1Img1, p1Img2, p1Img3, p1Img4, p1Img5, p1Img6, p1Img7, p1Img8]
  },
  {
    id: 2,
    titulo: 'Vivatti - Fisioterapia e Pilates',
    categoria: 'Social Media',
    imagemCapa: p2Capa, 
    descricaoCompleta: 'Cards e Carrosseis feitos para a Vivatti',
    imagensProjeto: [p2Capa, p2Img1, p2Img2, p2Img3, p2Img4, p2Img5, p2Img6, p2Img7, p2Img8] 
  },
  {
    id: 3,
    titulo: 'Dra. Natália Nóbrega - Ginecologista e Obstetra', 
    categoria: 'Social Media',
    imagemCapa: p3Capa, 
    descricaoCompleta: 'Cards e Carrosseis feitos para a Dra. Natália Nóbrega',
    imagensProjeto: [p3Capa, p3Img1, p3Img2, p3Img3, p3Img4, p3Img5] 
  },
  {
    id: 4,
    titulo: 'Dr. Iago Marques - Nefrologista ', 
    categoria: 'Social Media',
    imagemCapa: p4Capa, 
    descricaoCompleta: 'Carrosseis feitos para o Dr. Iago Marques',
    imagensProjeto: [p4Capa, p4Img1, p4Img2, p4Img3] 
  },
  {
    id: 5,
    titulo: 'Paloma Gomes - Biomédica Esteta', 
    categoria: 'Social Media',
    imagemCapa: p5Capa, 
    descricaoCompleta: 'Cards feitos para a Paloma Gomes',
    imagensProjeto: [p5Capa, p5Img1, p5Img2, p5Img3] 
  }
  ];


  useEffect(() => {
    if (projetoAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  
    return () => { document.body.style.overflow = 'unset'; };
  }, [projetoAberto]);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-header">
        <h2>Meu Portfólio</h2>
        <p>Confira alguns dos projetos que já transformaram a presença digital de marcas</p>
      </div>

      <div className="carousel-wrapper">
        <button className="carousel-arrow left" onClick={scrollLeft}>&#10094;</button>

        <div className="portfolio-carousel" ref={carouselRef}>
          {projetos.map((projeto) => (
            <div 
              className="portfolio-card" 
              key={projeto.id}
              onClick={() => setProjetoAberto(projeto)}
            >
              <div className="card-image">
                <img src={projeto.imagemCapa} alt={projeto.titulo} />
                <div className="overlay">
                  <span>Ver Projeto</span>
                </div>
              </div>
              <div className="card-info">
                <h3>{projeto.titulo}</h3>
                <span className="category">{projeto.categoria}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-arrow right" onClick={scrollRight}>&#10095;</button>
      </div>

      {/* --- NOSSA JANELA POP-UP (MODAL) --- */}
      {projetoAberto && (
        <div className="modal-overlay" onClick={() => setProjetoAberto(null)}>
          {/* O e.stopPropagation evita que clicar dentro do modal feche ele */}
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setProjetoAberto(null)}>
              &times;
            </button>
            
            <div className="modal-header">
              <h2>{projetoAberto.titulo}</h2>
              <span className="modal-category">{projetoAberto.categoria}</span>
            </div>

            <div className="modal-body">
              <p className="modal-description">{projetoAberto.descricaoCompleta}</p>
              
              <div className="modal-images">
                {projetoAberto.imagensProjeto.map((img, index) => (
                  <img key={index} src={img} alt={`${projetoAberto.titulo} - Detalhe ${index + 1}`} />
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-primary" onClick={() => setProjetoAberto(null)}>
                Incrível, quero fechar!
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}