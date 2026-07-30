import "./Achievements.css";
import { achievements } from "../../masters/achievementData";

const Achievements = () => {
  return (
    <section className="achievement-section">
      <div className="container">
        <div className="section-title">
          <span className="sectionBadge">Achievements</span>

          <h2>
            Career <span>Highlights</span>
          </h2>
        </div>

        <div className="achievement-grid">
          {achievements.map((item) => (
            <div className="achievement-card" key={item.title}>
              <h3>{item.number}</h3>

              <h4>{item.title}</h4>

              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
