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
              {/* Define the approaches array */}
              {(() => {
                const approaches = [
                  { name: 'Existencial', color: 'btn-primary' },
                  { name: 'Humanista', color: 'btn-success' },
                  { name: 'Cognitivo', color: 'btn-info' },
                ];

                const handleApproachClick = (approach) => {
                  alert(`Você clicou em ${approach.name}`);
                };

                return (
                  <div className="mt-5">
                    <p className="text-muted text-center mb-4">
                      Fernando é um <strong>psicólogo qualificado e experiente</strong>, com especializações em
                  <strong> saúde mental, psicologia existencial e antropologia cultural</strong>.
                  Sua ampla gama de conhecimentos o torna um profissional multidisciplinar capaz de
                  abordar os desafios complexos da <strong>psicologia clínica</strong>.
                </p>
                {approaches.map((approach) => (
                <div key={approach.name} className="col-md-4">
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
        </div>
      </section>
      