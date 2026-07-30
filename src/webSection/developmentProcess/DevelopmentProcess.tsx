import "./DevelopmentProcess.css";
import { processSteps } from "../../masters/processData";

const DevelopmentProcess = () => {
  return (
    <section className="process-section">
      <div className="container">
        <div className="section-title">
          <span className="sectionBadge">Development Process</span>

          <h2>
            How I Build <span>Products</span>
          </h2>
        </div>

        <div className="process-grid">
          {processSteps.map((item) => (
            <div className="process-card" key={item.step}>
              <div className="process-number">{item.step}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcess;
