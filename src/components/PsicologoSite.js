import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Heart, Brain, Users, Star, CheckCircle, Calendar, MessageCircle } from 'lucide-react';

const PsicologoSite = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({});

  const services = [
    { name: "Sessões Individuais", icon: "👤" },
    { name: "Atendimento Online", icon: "💻" },
    { name: "Atendimento Presencial", icon: "🏢" },
    { name: "Dependência Emocional", icon: "💔" },
    { name: "Depressão", icon: "😔" },
    { name: "Ansiedade", icon: "😰" },
    { name: "Angústia", icon: "😟" },
    { name: "Autoconhecimento", icon: "🪞" },
    { name: "Alteração de Humor", icon: "🎭" },
    { name: "Trauma", icon: "🧠" },
    { name: "Procrastinação", icon: "⏰" },
    { name: "Medos", icon: "😨" }
  ];

  const approaches = [
    {
      name: "Liberdade",
      description: "A psicologia existencial destaca a importância da liberdade individual e da responsabilidade pessoal na busca de sentido e na tomada de decisões significativas na vida.",
      color: "bg-primary"
    },
    {
      name: "Autenticidade",
      description: "A psicologia existencial valoriza a autenticidade, encorajando os indivíduos a se envolverem em uma busca pessoal e individual por sua própria verdade e valores.",
      color: "bg-success"
    },
    {
      name: "Angústia",
      description: "A psicologia existencial reconhece a angústia como uma parte inerente da condição humana. Ela explora como a consciência da finitude, da incerteza e da possibilidade de escolhas pode gerar angústia existencial.",
      color: "bg-warning"
    }
  ];

  const handleApproachClick = (approach) => {
    setModalContent(approach);
    setShowModal(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'sobre', 'services', 'contato'];
      const scrollPos = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-light">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary fs-3" href="#home">
            <Heart className="me-2" size={32} />
            Psicologias
          </a>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {[
                { id: 'home', name: 'Início' },
                { id: 'sobre', name: 'Sobre' },
                { id: 'services', name: 'Serviços' },
                { id: 'contato', name: 'Contato' }
              ].map(item => (
                <li key={item.id} className="nav-item">
                  <a
                    className={`nav-link px-3 ${activeSection === item.id ? 'text-primary fw-bold' : 'text-dark'}`}
                    href={`#${item.id}`}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-vh-100 d-flex align-items-center bg-gradient" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 text-white">
              <h1 className="display-4 fw-bold mb-4">
                Transforme sua vida com
                <span className="text-warning"> Psicoterapia</span>
              </h1>
              <p className="lead mb-4">
                Atendimento psicológico especializado em Belford Roxo e online.
                Sua jornada de autoconhecimento e bem-estar mental começa aqui.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#sobre" className="btn btn-warning btn-lg px-4">
                  <Calendar className="me-2" size={20} />
                  Agendar Consulta
                </a>
                <a
                  href="https://wa.me/5521965322700?text=Oi, encontrei seu perfil no google, gostaria de informações sobre a Psicoterapia."
                  className="btn btn-outline-light btn-lg px-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="me-2" size={20} />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="col-lg-6 text-center">
              <div className="position-relative">
                <div className="bg-white rounded-circle p-4 shadow-lg mx-auto" style={{width: '300px', height: '300px'}}>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260' viewBox='0 0 260 260'%3E%3Ccircle cx='130' cy='130' r='120' fill='%23e9ecef'/%3E%3Ccircle cx='130' cy='110' r='40' fill='%236c757d'/%3E%3Cpath d='M70 180c0-33 27-60 60-60s60 27 60 60' fill='%236c757d'/%3E%3C/svg%3E"
                    alt="Fernando Cesar - Psicólogo"
                    className="img-fluid rounded-circle"
                    style={{width: '260px', height: '260px'}}
                  />
                </div>
                <div className="position-absolute top-0 start-0 bg-success rounded-circle p-2">
                  <CheckCircle className="text-white" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-primary mb-3">Fernando Cesar Botelho Junior</h2>
                <p className="lead text-muted mb-4">PSICÓLOGO - CRP 05/55115</p>
                <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
                  <span className="badge bg-primary fs-6 px-3 py-2">
                    <Brain className="me-2" size={16} />
                    Análise Existencial
                  </span>
                  <span className="badge bg-success fs-6 px-3 py-2">
                    <Heart className="me-2" size={16} />
                    Humanista
                  </span>
                </div>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <MapPin className="text-primary mb-3" size={48} />
                      <h5 className="card-title">Presencial</h5>
                      <p className="card-text">Atendimento em consultório em Belford Roxo, RJ</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm">
                    <div className="card-body text-center">
                      <Phone className="text-success mb-3" size={48} />
                      <h5 className="card-title">Online</h5>
                      <p className="card-text">Consultas psicológicas por videochamada</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-muted text-center mb-4">
                  Fernando é um <strong>psicólogo qualificado e experiente</strong>, com especializações em
                  <strong> saúde mental, psicologia existencial e antropologia cultural</strong>.
                  Sua ampla gama de conhecimentos o torna um profissional multidisciplinar capaz de
                  abordar os desafios complexos da <strong>psicologia clínica</strong>.
                </p>

                <h4 className="text-center mb-4">Principais Abordagens Terapêuticas</h4>
                <div className="row g-3">
                  {approaches.map((approach, index) => (
                    <div key={index} className="col-md-4">
                      <button
                        className={`btn ${approach.color} w-100 py-3 text-white`}
                        onClick={() => handleApproachClick(approach)}
                      >
                        {approach.name}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold text-primary mb-3">Nossos Serviços</h2>
                <p className="lead text-muted">Oferecemos uma ampla gama de serviços especializados</p>
              </div>

              <div className="row g-4">
                {services.map((service, index) => (
                  <div key={index} className="col-lg-3 col-md-4 col-sm-6">
                    <div className="card h-100 border-0 shadow-sm hover-card">
                      <div className="card-body text-center p-4">
                        <div className="fs-1 mb-3">{service.icon}</div>
                        <h6 className="card-title fw-bold">{service.name}</h6>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h3 className="fw-bold mb-3">Pronto para começar sua jornada?</h3>
              <p className="mb-0">Agende sua consulta hoje mesmo e dê o primeiro passo rumo ao seu bem-estar.</p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <iframe
                src="https://consultorio.me/pro/fernando-cesar-botelho-junior?external=true"
                className="w-100 rounded shadow"
                style={{height: '400px', border: 'none'}}
                title="Sistema de agendamento"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <h2 className="fw-bold text-primary mb-4">Saúde Mental</h2>
              <p className="text-muted mb-4" style={{textAlign: 'justify'}}>
                Na busca por uma saúde mental plena, é essencial reconhecer a importância da
                responsabilidade existencial. Essa abordagem nos convida a refletir sobre como nossas
                escolhas, ações e relacionamentos moldam nossa experiência de vida. Cada um de nós é
                responsável por dar significado às próprias vivências, enfrentando desafios e tomando
                decisões que impactam nosso bem-estar.
              </p>

              <div className="d-flex gap-3 mb-4">
                <a
                  href="https://www.facebook.com/psibr1"
                  className="btn btn-outline-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com/fernandocesarb.junior/"
                  className="btn btn-outline-danger"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.327449567954!2d-43.39985358503621!3d-22.761753585078175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x99641b023d0a0b%3A0x9a6e2f2e2d6a0e4!2sR.%20Jo%C3%A3o%20Fernandes%20Neto%2C%201166%20-%20Centro%2C%20Belford%20Roxo%20-%20RJ%2C%2026150-510%2C%20Brasil!5e0!3m2!1sen!2sbr!4v1697297345678"
                    width="100%"
                    height="300"
                    style={{border: 0}}
                    allowFullScreen
                    loading="lazy"
                    title="Localização do consultório"
                  />
                </div>
                <div className="card-footer bg-white">
                  <h6 className="fw-bold mb-2">Endereço do Consultório:</h6>
                  <p className="mb-0 text-muted">
                    Rua João Fernandes Neto, nº 1166<br/>
                    Centro - Belford Roxo, RJ<br/>
                    CEP: 26130-050
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8">
              <p className="mb-0">
                &copy; 2025 Fernando Cesar Botelho Junior - Psicólogo CRP 05/55115 - Todos os direitos reservados.
              </p>
            </div>
            <div className="col-md-4 text-md-end">
              <Heart className="text-danger me-2" size={20} />
              <span>Cuidando da sua saúde mental</span>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Fixed Button */}
      <a
        href="https://wa.me/5521965322700?text=Oi, encontrei seu perfil no google, gostaria de informações sobre a Psicoterapia."
        className="btn btn-success rounded-circle position-fixed shadow-lg"
        style={{
          bottom: '20px',
          right: '20px',
          width: '60px',
          height: '60px',
          zIndex: 1000
        }}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={28} />
      </a>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{modalContent.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                />
              </div>
              <div className="modal-body">
                <p>{modalContent.description}</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .hover-card:hover {
          transform: translateY(-5px);
          transition: transform 0.3s ease;
        }

        .bg-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .navbar {
          backdrop-filter: blur(10px);
        }

        .card {
          transition: all 0.3s ease;
        }

        .card:hover {
          box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important;
        }

        section {
          scroll-margin-top: 80px;
        }
      `}</style>
    </div>
  );
};

export default PsicologoSite;