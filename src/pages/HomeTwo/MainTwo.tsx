
import "./MainTwo.css";

type Feature = { icon: string; title: string; description: string };

const features: Feature[] = [
  { icon: "▣", title: "Modern & Clean Design", description: "Visually appealing and easy to navigate." },
  { icon: "⌕", title: "SEO Friendly", description: "Helps you get found online." },
  { icon: "▯", title: "100% Responsive", description: "Looks great on all devices." },
  { icon: "▧", title: "Easy to Manage", description: "No technical skills needed." },
  { icon: "◴", title: "Fast Loading", description: "Better user experience." },
  { icon: "▤", title: "On-Time Delivery", description: "Because your time matters." },
];

export default function ShubhamLowerDesign() {
  return (
    <main className="sl-page">
      <section className="sl-benefits">
        <div className="sl-eyebrow">Why Choose Me?</div>
        <h2>Clean Design. Solid Code.<br />Real Support.</h2>
        <p className="sl-intro">I focus on simplicity, performance and your business goals. Every<br className="sl-desktop" /> website I build is designed to be fast, responsive and easy to manage.</p>

        <div className="sl-features">
          {features.map((feature) => (
            <div className="sl-feature" key={feature.title}>
              <span className="sl-feature-icon" aria-hidden="true">{feature.icon}</span>
              <div><h3>{feature.title}</h3><p>{feature.description}</p></div>
            </div>
          ))}
        </div>

        <div className="sl-promo">
          <img src="/assets/business-card-photo.jpg" alt="Laptop displaying a business website beside a plant and coffee" />
          <div className="sl-promo-copy">
            <h3>Your Business Deserves<br />Better Online Presence.</h3>
            <p>Let’s create a website that not only looks great,<br className="sl-desktop" /> but also works for your business — 24/7.</p>
            <a className="sl-button" href="#sl-contact">Get Started <span>→</span></a>
          </div>
          <span className="sl-spark" aria-hidden="true">〃</span>
        </div>
      </section>

      <section className="sl-styles">
        <div className="sl-eyebrow sl-eyebrow-dark">Two Ways to Bring Your Business Online</div>
        <h2>Choose the Style That<br />Fits Your Business.</h2>
        <p className="sl-styles-intro">Whether you want a simple and elegant brochure look or a<br className="sl-desktop" /> full professional website, I’ve got you covered.</p>
        <div className="sl-style-cards">
          <article className="sl-style-card sl-style-card-light">
            <span className="sl-card-icon">▣</span>
            <h3>Turn Your Business Into<br />a Digital Brochure.</h3>
            <p>A clean, modern static website that showcases your services, portfolio and contact details — all in one place.</p>
            <ul><li>Perfect for small businesses,</li><li>freelancers and professionals.</li></ul>
            <a className="sl-button" href="#sl-contact">Explore Templates <span>→</span></a>
          </article>
          <article className="sl-style-card sl-style-card-outline">
            <span className="sl-card-icon">⌕</span>
            <h3>Turn Your Business Into<br />a Professional Website.</h3>
            <p>A complete online presence with multiple pages, detailed information, portfolio, services and easy contact options.</p>
            <ul><li>Best for established businesses</li><li>and growing brands.</li></ul>
            <a className="sl-button" href="#sl-contact">Explore Templates <span>→</span></a>
          </article>
        </div>
        <p className="sl-quote">“It’s not just a website, it’s your business — online.”<br /><span>— Shubham</span></p>
      </section>

      <section className="sl-contact" id="sl-contact">
        <div className="sl-contact-heading">
          <div className="sl-eyebrow">Get In Touch</div>
          <h2>Let’s Build Your Business’s<br />Digital Presence.</h2>
          <p>Have a project in mind? Fill out the form or reach out directly.<br className="sl-desktop" /> I’d love to hear from you!</p>
          <div className="sl-doodle" aria-hidden="true">Let’s<br />Talk! ↶</div>
        </div>
        <div className="sl-contact-grid">
          <div className="sl-contact-info">
            <div className="sl-contact-item"><span>✉</span><div><small>Email</small><strong>shubhi1tech@gmail.com</strong></div></div>
            <div className="sl-contact-item"><span>⌕</span><div><small>Phone</small><strong>+91 73544 00137</strong></div></div>
            <div className="sl-contact-item"><span>⌖</span><div><small>Location</small><strong>Mumbai, Maharashtra</strong></div></div>
            <div className="sl-contact-item"><span className="sl-whatsapp">◉</span><div><small>WhatsApp</small><strong>Chat with me</strong></div></div>
          </div>
          <form className="sl-form" onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:shubhi1tech@gmail.com?subject=${encodeURIComponent('Website project enquiry')}&body=${encodeURIComponent(`Name: ${(e.currentTarget.elements.namedItem('name') as HTMLInputElement).value}\nEmail: ${(e.currentTarget.elements.namedItem('email') as HTMLInputElement).value}\nProject Type: ${(e.currentTarget.elements.namedItem('project') as HTMLSelectElement).value}\nMessage: ${(e.currentTarget.elements.namedItem('message') as HTMLTextAreaElement).value}`)}`; }}>
            <div className="sl-form-row">
              <label>Your Name <b>*</b><input name="name" placeholder="Enter your name" required /></label>
              <label>Your Email <b>*</b><input name="email" type="email" placeholder="Enter your email" required /></label>
            </div>
            <label>Project Type<select name="project" defaultValue=""><option value="" disabled>Select service</option><option>Business Brochure Website</option><option>Professional Website</option><option>Portfolio Website</option><option>Other</option></select></label>
            <label>Your Message <b>*</b><textarea name="message" placeholder="Tell me about your project..." rows={3} required /></label>
            <button className="sl-button sl-submit" type="submit">Send Message <span>→</span></button>
            <small className="sl-response-note">I usually respond within 24 hours.</small>
          </form>
        </div>
      </section>

      <footer className="sl-footer">
        <div className="sl-footer-hero">
          <img src="/src/assets/images/footerImg.jpg" alt="Laptop, plant and coffee on a desk" />
          <div className="sl-footer-hero-copy"><h2>Ready to Get Your<br />Business Online?</h2><p>Let’s turn your ideas into a professional website.</p><a className="sl-button" href="#sl-contact">Get Started <span>→</span></a></div>
        </div>
        <div className="sl-footer-bottom">
          <div className="sl-brand"><strong><span>⌁</span> Shubham</strong><p>Clean Websites. Stronger Businesses.</p></div>
          <div className="sl-footer-links"><h4>Quick Links</h4><a href="#top">Home</a><a href="#sl-contact">Services</a><a href="#sl-contact">Portfolio</a><a href="#sl-contact">Why Website?</a><a href="#sl-contact">Pricing</a><a href="#sl-contact">Reviews</a><a href="#sl-contact">Contact</a></div>
          <div className="sl-footer-links"><h4>Services</h4><a href="#sl-contact">Business Website</a><a href="#sl-contact">Portfolio Website</a><a href="#sl-contact">Landing Page</a><a href="#sl-contact">Personal Brand Website</a><a href="#sl-contact">Small Business Website</a></div>
          <div className="sl-social"><h4>Follow Me</h4><div><a href="https://instagram.com" aria-label="Instagram">◎</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a></div></div>
          <small className="sl-copyright">© 2025 Shubham. All rights reserved.</small>
        </div>
      </footer>
    </main>
  );
}
