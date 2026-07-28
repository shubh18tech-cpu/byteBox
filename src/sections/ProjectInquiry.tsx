import React, { useState } from "react";
import "./ProjectInquiry.css";

const ProjectInquiry = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    projectType: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <section className="inquiry-container">
      <div className="inquiry-wrapper">
        {/* Left Form Section */}
        <div className="inquiry-form-section">
          <h2 className="inquiry-title">Contact for Inquiry</h2>

          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="form-row">
              <div className="form-group">
                <label>First name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <div className="phone-input-wrapper">
                  <span className="globe-icon">🌐</span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="form-group full-width">
              <label>Project Type</label>
              <input
                type="text"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
              />
            </div>

            <div className="form-submit">
              <button type="submit" className="submit-btn">
                Send Request
              </button>
            </div>
          </form>
        </div>

        {/* Right Tilted Image Section */}
        {/* <div className="inquiry-image-section">
          <div className="polaroid-wrapper">
            <div className="green-tape"></div>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
              alt="Workspace"
              className="polaroid-img"
            />
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default ProjectInquiry;
