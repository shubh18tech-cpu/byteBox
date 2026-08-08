import "./Testimonials.css";
import { FaStar } from "react-icons/fa";
import { testimonials } from "../../masters/testimonialData";

const Testimonials = () => {
  return (
    <section className="testimonial-section" id="testimonials">
      <div className="container">
        <div className="section-title">
          <span className="sectionBadge">Testimonials</span>

          <h2>
            What People Say <span>About Me</span>
          </h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.name}>
              <div className="quote">"</div>

              <p>{item.message}</p>

              <div className="rating">
                {Array.from({
                  length: item.rating,
                }).map((_, index) => (
                  <FaStar key={index} />
                ))}
              </div>

              <div className="profile">
                <img src={item.avatar} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>

                  <span>{item.role}</span>

                  <small>{item.company}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
