import "./Services.css";
import { services } from "../../masters/serviceData";

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <div className="section-title">
          <span className="sectionBadge">Services</span>

          <h2>What I <span>Do</span></h2>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.title}>
                <div className="service-icon">
                  <Icon />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
