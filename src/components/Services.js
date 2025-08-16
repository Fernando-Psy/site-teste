import { services } from '../utils/constants';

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