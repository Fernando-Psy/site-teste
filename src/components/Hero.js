import { Calendar, MessageCircle, CheckCircle } from 'react-feather';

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