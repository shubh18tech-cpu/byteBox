import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles, Asterisk } from "lucide-react";
import "./Pricing.css";

const plans = [
  {
    id: "01",
    name: "Basic",
    subtitle: "A strong place to start.",
    price: "2,499/-",
    description:
      "Everything you need to establish a clean and professional online presence.",
    features: [
      "Single-page website",
      "Custom, modern design",
      "Mobile responsive layout",
      "Contact form integration",
      "WhatsApp contact button",
      "7 days support",
    ],
    popular: false,
    cta: "Get started",
  },
  {
    id: "02",
    name: "Standard",
    subtitle: "For businesses ready to grow.",
    price: "5,999/-",
    description:
      "A more complete website experience to showcase your business and connect with customers.",
    features: [
      "Up to 3 website sections",
      "Custom UI / UX design",
      "Fully responsive development",
      "Contact form integration",
      "WhatsApp integration",
      "Google Maps integration",
      "Image gallery / reels section",
      "Social media integration",
      "15 days support",
    ],
    popular: true,
    cta: "Choose standard",
  },
  {
    id: "03",
    name: "Premium",
    subtitle: "Built for bigger ambitions.",
    price: "10,799/-",
    description:
      "A complete digital experience with more room for your brand, content and business goals.",
    features: [
      "Up to 5 website pages",
      "Premium custom design",
      "Advanced responsive layouts",
      "Contact form integration",
      "WhatsApp integration",
      "Google Maps integration",
      "Advanced image gallery / reels section",
      "Basic SEO-friendly structure",
      "Social media integration",
      "1 month support",
    ],
    popular: false,
    cta: "Go premium",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.2, 0.75, 0.2, 1] as const,
    },
  },
};

export default function Pricing() {
  const reduce = useReducedMotion();

  return (
    <section className="pricing-section section-pad" id="pricing">
      <div className="section-shell">
        {/* Heading */}
        <div className="pricing-heading">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow">
              <span className="eyebrow-line" />
              SIMPLE & TRANSPARENT PRICING
            </div>

            <h2>
              The right plan.
              <br />
              <em>The right beginning.</em>
            </h2>

            <p>
              Thoughtful websites, without unnecessary complexity. Choose a
              package that fits your business and where you want to take it
              next.
            </p>
          </motion.div>

          <motion.div
            className="pricing-heading-note"
            initial={reduce ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Asterisk size={25} />
            <span>
              ONE CLEAR PRICE.
              <br />
              NO UNNECESSARY COMPLEXITY.
            </span>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <motion.div
          className="pricing-grid"
          variants={containerVariants}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {plans.map((plan) => (
            <motion.article
              key={plan.id}
              variants={cardVariants}
              className={`pricing-card ${
                plan.popular ? "pricing-featured" : ""
              }`}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -10,
                      transition: { duration: 0.3 },
                    }
              }
            >
              {plan.popular && (
                <div className="pricing-popular">
                  <Sparkles size={13} />
                  MOST POPULAR
                </div>
              )}

              <div className="pricing-card-top">
                <div className="pricing-plan-meta">
                  <span className="pricing-plan-number">PLAN / {plan.id}</span>

                  {!plan.popular && <span className="pricing-plan-dot" />}
                </div>

                <h3>{plan.name}</h3>
                <span className="pricing-subtitle">{plan.subtitle}</span>

                <p className="pricing-description">{plan.description}</p>
              </div>

              <div className="pricing-price">
                <span className="pricing-currency">₹</span>
                <strong>{plan.price}</strong>
                <span className="pricing-onwards">/ onwards</span>
              </div>

              <div className="pricing-divider" />

              <div className="pricing-features-heading">
                <span>WHAT'S INCLUDED</span>
                <span>{plan.features.length} FEATURES</span>
              </div>

              <ul className="pricing-features">
                {plan.features.map((feature, index) => (
                  <motion.li
                    key={feature}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: reduce ? 0 : index * 0.045,
                    }}
                  >
                    <span className="pricing-check">
                      <Check size={13} strokeWidth={2.5} />
                    </span>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <a
                href={`https://wa.me/917999720862?text=${encodeURIComponent(
                  `Hi SHABBY, I'm interested in your ${plan.name} website package (₹${plan.price}). I'd like to discuss my project.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="pricing-button"
              >
                {plan.cta}
                <ArrowUpRight size={18} />
              </a>

              <span className="pricing-card-footer">
                SHABBY / DIGITAL EXPERIENCES
              </span>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          className="pricing-bottom"
          initial={reduce ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="pricing-bottom-dot" />
            HAVE SOMETHING DIFFERENT IN MIND?
          </div>

          <a href="/#contact">
            Let's discuss a custom project
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
