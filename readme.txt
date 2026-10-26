Folder Structure

portfolio/
│
├── public/
│   ├── favicon.ico
│   ├── resume.pdf
│   ├── robots.txt
│   └── og-image.png
│
├── src/
│
│   ├── app/
│   │   ├── App.tsx
│   │   └── providers.tsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── logos/
│   │   └── svg/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── ui/
│   │   └── sections/
│   │
│   ├── constants/
│   │   ├── routes.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   └── socialLinks.ts
│   │
│   ├── hooks/
│   │   ├── useScroll.ts
│   │   ├── useTheme.ts
│   │   └── useWindowSize.ts
│   │
│   ├── layouts/
│   │   └── MainLayout.tsx
│   │
│   ├── pages/
│   │   └── Home/
│   │       ├── Home.tsx
│   │       └── Home.module.css
│   │
│   ├── routes/
│   │   └── AppRoutes.tsx
│   │
│   ├── services/
│   │   └── email.service.ts
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── reset.css
│   │
│   ├── types/
│   │   ├── project.ts
│   │   └── skill.ts
│   │
│   ├── utils/
│   │   ├── helpers.ts
│   │   └── scroll.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md









@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap");

:root {
  font-family: "DM Sans", Inter, Arial, sans-serif;
  color: #101b3d;
  background: #f7f9ff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 80px;
}

body {
  margin: 0;
  padding: 0;
  background: #f7f9ff;
  overflow-wrap: break-word;
}

a {
  color: inherit;
  text-decoration: none;
}

img,
svg,
video,
canvas {
  display: block;
  max-width: 100%;
}

button,
input,
select,
textarea {
  font: inherit;
}

.shubham-site {
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(23, 40, 92, 0.08);
}

.shubham-site *,
.sl-page * {
  min-width: 0;
}

.button {
  min-height: 42px;
  padding: 0 22px;
  border: 0;
  border-radius: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.button:hover,
.small-button:hover {
  transform: translateY(-2px);
}

.button-purple {
  color: #fff;
  background: linear-gradient(105deg, #493cff, #853cf3);
  box-shadow: 0 6px 16px rgba(104, 64, 255, 0.23);
}

.button-purple span,
.text-link span {
  font-size: 17px;
  line-height: 0;
}

.button-outline {
  border: 1px solid #9565ff;
  color: #fff;
  background: transparent;
}

/* Header */
.site-header {
  position: relative;
  z-index: 50;
  width: 100%;
  min-height: 70px;
  padding: 12px clamp(20px, 5.1%, 96px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  background: #071522;
  color: #fff;
}

.site-header .brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.4px;
  white-space: nowrap;
}

.site-header .brand-mark {
  font-family: monospace;
  color: #9b70ff;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -3px;
  margin-right: 2px;
}

.main-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 1.6vw, 26px);
  font-size: 12px;
  font-weight: 600;
}

.main-nav a {
  position: relative;
  padding: 8px 0;
  opacity: 0.88;
  white-space: nowrap;
  transition: color 0.2s ease, opacity 0.2s ease;
}

.main-nav a:hover {
  color: #b99aff;
  opacity: 1;
}

.main-nav a.active::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  border-radius: 3px;
  background: #a27aff;
}

.site-header .header-cta {
  flex: 0 0 auto;
}

.nav-toggle {
  display: none;
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  padding: 10px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  cursor: pointer;
}

.nav-toggle span {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.nav-toggle.is-open span:first-child {
  transform: translateY(7px) rotate(45deg);
}

.nav-toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.nav-toggle.is-open span:last-child {
  transform: translateY(-7px) rotate(-45deg);
}

/* Hero */
.hero {
  min-height: 560px;
  background: radial-gradient(ellipse at 79% 55%, #17263b 0%, #071522 48%, #06111c 100%);
  color: #fff;
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  align-items: center;
  gap: clamp(24px, 3vw, 56px);
  padding: clamp(64px, 7vw, 120px) clamp(28px, 5.2%, 100px);
  position: relative;
  overflow: hidden;
}

.hero:before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(130deg, transparent 55%, rgba(115, 94, 255, 0.08));
  pointer-events: none;
}

.hero-copy {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 700px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  border-radius: 20px;
  background: #eeebff;
  color: #5d4aff;
  padding: 5px 11px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.3;
}

.hero .eyebrow {
  background: #e6ddff;
  color: #4f42b7;
}

.hero h1 {
  font-size: clamp(38px, 4.2vw, 76px);
  line-height: 1.05;
  letter-spacing: -0.045em;
  margin: 22px 0 20px;
  font-weight: 800;
  color: #fff;
  overflow-wrap: anywhere;
}

.hero h1 span {
  color: #9b70ff;
}

.hero-copy > p {
  max-width: 620px;
  color: #e0e5ed;
  font-size: clamp(14px, 0.95vw, 18px);
  line-height: 1.75;
  margin: 0;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 28px;
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(18px, 2vw, 36px);
  margin-top: clamp(34px, 4vw, 60px);
}

.hero-points > div {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.icon {
  width: 22px;
  height: 22px;
  flex: none;
}

.hero-points .icon {
  width: 27px;
  height: 27px;
  color: #fff;
}

.hero-points span {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.hero-points b {
  font-size: 12px;
  font-weight: 700;
}

.hero-points small {
  font-size: 10px;
  color: #c0cad9;
  white-space: normal;
}

.hero-visual {
  position: relative;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}

.hero-visual > img {
  width: 100%;
  max-width: 780px;
  max-height: 650px;
  object-fit: contain;
  mix-blend-mode: screen;
  filter: drop-shadow(0 20px 25px rgba(0, 0, 0, 0.3));
  position: relative;
  left: 10px;
}

.handwritten {
  position: absolute;
  right: 0;
  top: 18px;
  z-index: 2;
  font-size: 18px;
  font-weight: 700;
  font-style: italic;
  line-height: 1.2;
  transform: rotate(10deg);
  color: #f0eaff;
  text-align: center;
  font-family: Kalam, cursive;
}

.handwritten span {
  display: block;
  color: #a47bff;
  font-size: 34px;
  margin-left: 42px;
}

/* Sections */
.section {
  padding: clamp(40px, 4vw, 70px) clamp(28px, 5.2%, 100px);
  background: linear-gradient(120deg, #fff 0%, #f6f8ff 100%);
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}

.section-heading h2,
.business-band h2 {
  font-size: clamp(25px, 2.3vw, 42px);
  line-height: 1.18;
  letter-spacing: -0.025em;
  margin: 8px 0 7px;
  font-weight: 800;
  color: #101b3d;
  overflow-wrap: anywhere;
}

.section-heading p {
  font-size: 13px;
  line-height: 1.6;
  color: #7890b4;
  margin: 0;
}

.text-link {
  font-size: 12px;
  font-weight: 700;
  color: #4e3cff;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  white-space: nowrap;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: clamp(12px, 1.2vw, 22px);
}

.service-card {
  border: 1px solid #e1e7fb;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 14px;
  padding: 22px 20px;
  box-shadow: 0 5px 14px rgba(29, 53, 105, 0.025);
  min-height: 190px;
}

.icon-bubble {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #f0edff;
  color: #5947ff;
  display: grid;
  place-items: center;
  margin-bottom: 14px;
}

.icon-bubble .icon {
  width: 23px;
  height: 23px;
}

.service-card h3,
.project-card h3,
.benefit h3,
.price-card h3 {
  font-size: 14px;
  line-height: 1.35;
  font-weight: 800;
  margin: 0 0 8px;
  color: #162344;
}

.service-card p {
  font-size: 12px;
  line-height: 1.65;
  color: #7890b4;
  margin: 0;
}

.portfolio-section {
  padding-top: clamp(40px, 3.8vw, 66px);
  background: linear-gradient(120deg, #f5f7ff, #fbfcff);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.2vw, 22px);
}

.project-card {
  padding: 10px 10px 15px;
  border: 1px solid #dce3fa;
  border-radius: 14px;
  background: #fff;
  min-width: 0;
  box-shadow: 0 5px 15px rgba(24, 43, 89, 0.025);
}

.project-image {
  width: 100%;
  height: clamp(130px, 10vw, 205px);
  object-fit: cover;
  display: block;
  border-radius: 8px;
  border: 1px solid #e2e6f1;
  background: #f1f4fa;
}

.project-card h3 {
  margin: 13px 3px 9px;
  font-size: 13px;
  overflow-wrap: anywhere;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 0 3px 12px;
}

.tag-row span {
  font-size: 10px;
  color: #5747ff;
  background: #f0edff;
  border-radius: 10px;
  padding: 4px 8px;
}

.project-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 0 3px;
}

.small-button {
  font-size: 10px;
  line-height: 1.2;
  min-height: 30px;
  padding: 7px 11px;
  border: 1px solid #cbd4ef;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: normal;
  text-align: center;
  transition: transform 0.2s ease;
}

.dark-button {
  background: #101c3e;
  color: #fff;
  border-color: #101c3e;
}

/* Business brochure section */
.business-band {
  margin: 12px 0 0;
  padding: clamp(32px, 3.6vw, 64px) clamp(28px, 5.2%, 100px);
  border-radius: 18px;
  background: radial-gradient(ellipse at 80% 25%, #ece6ff 0%, transparent 34%), linear-gradient(110deg, #f2f4ff 0%, #effaff 100%);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.9fr);
  gap: clamp(24px, 3vw, 56px);
  position: relative;
  overflow: hidden;
}

.business-copy {
  position: relative;
  min-width: 0;
}

.business-band h2 {
  font-size: clamp(26px, 2.5vw, 44px);
  margin: 10px 0 14px;
}

.business-copy > p {
  max-width: 620px;
  font-size: 13px;
  line-height: 1.75;
  color: #6c85ac;
  margin: 0 0 20px;
}

.business-image-wrap {
  min-height: 260px;
  width: 100%;
  max-width: 560px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
}

.business-image-wrap img {
  width: 100%;
  max-height: 460px;
  object-fit: contain;
  mix-blend-mode: multiply;
}

.benefit-list {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: 12px 0;
}

.benefit {
  display: flex;
  align-items: center;
  gap: 16px;
}

.benefit .icon-bubble {
  margin: 0;
  width: 54px;
  height: 54px;
  flex: 0 0 54px;
  background: #f5f1ff;
}

.benefit h3 {
  font-size: 14px;
  margin-bottom: 6px;
}

.benefit p {
  font-size: 12px;
  line-height: 1.55;
  color: #7890b4;
  margin: 0;
}

/* Pricing */
.pricing-section {
  margin-top: 12px;
  border-radius: 17px;
  background: linear-gradient(120deg, #fbfcff, #f2f8ff);
}

.billing-switch {
  display: flex;
  align-items: center;
  background: #f0edff;
  border-radius: 22px;
  padding: 3px;
  color: #7563cc;
  font-size: 11px;
  white-space: nowrap;
}

.billing-switch span,
.billing-switch strong {
  padding: 8px 15px;
  border-radius: 20px;
  font-weight: 600;
}

.billing-switch strong {
  background: linear-gradient(100deg, #6248ff, #9b48ff);
  color: #fff;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(14px, 1.5vw, 25px);
}

.price-card {
  position: relative;
  border: 1px solid #dfe5f5;
  border-radius: 14px;
  background: #fff;
  padding: clamp(22px, 2vw, 34px);
  min-width: 0;
}

.price-card.popular {
  border: 1.5px solid #7853ff;
  box-shadow: 0 7px 20px rgba(92, 66, 255, 0.07);
}

.popular-label {
  position: absolute;
  top: -11px;
  left: 18px;
  background: linear-gradient(100deg, #5b46ff, #a147ff);
  color: #fff;
  padding: 6px 15px;
  border-radius: 15px;
  font-size: 10px;
  font-weight: 700;
}

.price-card h3 {
  font-size: 16px;
  margin: 0 0 4px;
}

.plan-subtitle {
  font-size: 12px;
  color: #7890b4;
  margin: 0 0 20px;
}

.price {
  font-size: clamp(27px, 2vw, 36px);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #10203f;
  margin-bottom: 17px;
}

.price small {
  font-size: 11px;
  font-weight: 500;
  color: #7890b4;
  letter-spacing: 0;
}

.price-card ul {
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.price-card li {
  font-size: 12px;
  color: #6880a4;
  position: relative;
  padding-left: 20px;
  line-height: 1.45;
}

.price-card li:before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #20458d;
  font-weight: 800;
}

.price-card .button {
  width: 100%;
  min-height: 38px;
  font-size: 11px;
  border-radius: 10px;
}

.button-light {
  border: 1px solid #9b83ff;
  color: #5140ff;
  background: #fff;
}

/* Reviews */
.reviews-section {
  margin-top: 12px;
  border-radius: 17px;
  background: linear-gradient(120deg, #fbfcff, #f6f8ff);
  padding-bottom: 36px;
}

.review-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(14px, 1.4vw, 24px);
}

.review-card {
  background: #fff;
  border: 1px solid #e0e7f8;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(24, 43, 89, 0.025);
}

.review-person {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 13px;
}

.review-person img {
  width: 47px;
  height: 47px;
  flex: 0 0 47px;
  object-fit: cover;
  border-radius: 50%;
  background: #e8edf6;
}

.review-person h3 {
  font-size: 12px;
  margin: 0 0 2px;
  color: #172444;
}

.review-person p {
  font-size: 11px;
  color: #8196b5;
  margin: 0 0 3px;
}

.stars {
  font-size: 12px;
  letter-spacing: 1px;
  color: #f5b83b;
}

.review-text {
  font-size: 12px;
  line-height: 1.7;
  color: #7890b4;
  margin: 0;
}

/* Footer */
.site-footer {
  background: #061522;
  color: #fff;
  padding: 34px clamp(28px, 5.2%, 100px) 20px;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.footer-top > div:first-child p {
  font-size: 11px;
  line-height: 1.6;
  color: #b6c3d2;
  margin: 10px 0 0;
}

.footer-top nav {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(12px, 1.8vw, 26px);
  font-size: 11px;
  color: #e1e7f1;
}

.footer-top nav a {
  white-space: nowrap;
}

.socials {
  display: flex;
  gap: 13px;
  align-items: center;
  color: #b48aff;
  font-weight: 800;
  font-size: 17px;
}

.socials a:last-child {
  font-size: 13px;
}

.footer-bottom {
  display: flex;
  justify-content: flex-end;
  margin-top: 22px;
  color: #9baabd;
  font-size: 10px;
}

/* Secondary landing page */
.sl-page {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: clamp(10px, 1.2vw, 20px);
  background: #fff;
  color: #102039;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  line-height: 1.55;
  box-sizing: border-box;
}

.sl-page h2,
.sl-page h3,
.sl-page h4,
.sl-page p {
  margin-top: 0;
}

.sl-page h2,
.sl-page h3,
.sl-page h4 {
  font-family: "Manrope", "DM Sans", sans-serif;
  line-height: 1.25;
}

.sl-page h2 {
  font-size: clamp(24px, 3vw, 42px);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 12px;
}

.sl-page h3 {
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 12px;
}

.sl-page p {
  margin-bottom: 0;
}

.sl-benefits,
.sl-contact {
  background: linear-gradient(135deg, #f7f7ff 0%, #f0f5fc 100%);
  border-radius: 14px;
  padding: clamp(28px, 3vw, 48px) clamp(22px, 3.2vw, 58px);
  margin-bottom: 18px;
}

.sl-eyebrow {
  display: inline-block;
  color: #6445ff;
  background: #eeeaff;
  border-radius: 20px;
  padding: 4px 9px;
  font-size: 10px;
  font-weight: 700;
  margin-bottom: 9px;
}

.sl-intro,
.sl-styles-intro,
.sl-contact-heading > p {
  font-size: 13px;
  color: #667d9d;
  line-height: 1.7;
}

.sl-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px 34px;
  margin: 34px 0 38px;
}

.sl-feature {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sl-feature-icon {
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #e7e5ff;
  color: #503cff;
  font-size: 23px;
  font-weight: 700;
}

.sl-feature h3 {
  font-size: 13px;
  margin: 0 0 3px;
}

.sl-feature p {
  font-size: 11px;
  line-height: 1.6;
  color: #6b809e;
}

.sl-promo {
  position: relative;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e7ecf7;
  border-radius: 13px;
  padding: 12px;
  display: grid;
  grid-template-columns: minmax(0, 0.65fr) minmax(0, 1fr);
  align-items: center;
  gap: 32px;
  box-shadow: 0 8px 30px rgba(39, 62, 110, 0.04);
}

.sl-promo > img {
  width: 100%;
  height: 100%;
  min-height: 190px;
  max-height: 320px;
  object-fit: cover;
  border-radius: 9px;
}

.sl-promo-copy {
  padding: 12px 8px;
}

.sl-promo-copy h3 {
  font-size: clamp(18px, 1.6vw, 25px);
  margin-bottom: 12px;
}

.sl-promo-copy p {
  font-size: 12px;
  line-height: 1.7;
  color: #6a809e;
  margin-bottom: 18px;
}

.sl-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  text-decoration: none;
  border: 0;
  border-radius: 30px;
  padding: 11px 20px;
  background: linear-gradient(100deg, #673bff, #5540ff);
  color: white;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 5px 12px #5e43ff22;
}

.sl-button span {
  font-size: 16px;
  line-height: 10px;
}

.sl-spark {
  position: absolute;
  right: 11%;
  top: -17px;
  color: #583dff;
  font-size: 35px;
  transform: rotate(25deg);
}

.sl-styles {
  background: radial-gradient(ellipse at 100% 0%, #152433 0, #07131c 52%, #06121a 100%);
  color: #f7f8ff;
  border-radius: 12px;
  padding: clamp(28px, 3vw, 48px) clamp(22px, 3.2vw, 58px);
  margin-bottom: 18px;
}

.sl-eyebrow-dark {
  color: #f6f4ff;
  background: #242f43;
}

.sl-styles h2 {
  font-size: clamp(25px, 3vw, 42px);
  color: #fff;
}

.sl-styles-intro {
  color: #c1cad8;
  margin-bottom: 28px;
}

.sl-style-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.sl-style-card {
  border-radius: 12px;
  padding: 24px 22px 22px;
  min-height: 300px;
}

.sl-style-card-light {
  background: #fff;
  color: #13213a;
}

.sl-style-card-outline {
  border: 1px solid #8b9ab6;
  color: #f5f6ff;
  background: rgba(7, 19, 29, 0.15);
}

.sl-card-icon {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  background: #eeeaff;
  color: #6244ff;
  display: grid;
  place-items: center;
  font-size: 23px;
  margin-bottom: 18px;
}

.sl-style-card-light .sl-card-icon {
  background: #6540ff;
  color: #fff;
}

.sl-style-cardsH3 {
  color: #06121a;
}

.sl-style-cardsH3Sec {
  color: #fff;
}

.sl-style-card h3 {
  font-size: 18px;
  margin-bottom: 14px;
}

.sl-style-card p {
  font-size: 12px;
  line-height: 1.7;
  color: #7b8ba5;
  margin-bottom: 15px;
}

.sl-style-card-outline p {
  color: #c2ccda;
}

.sl-style-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
  font-size: 11px;
}

.sl-style-card li:before {
  content: "✓";
  color: #6346ff;
  font-weight: 800;
  margin-right: 8px;
}

.sl-quote {
  text-align: center;
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 14px;
  line-height: 1.7;
  margin-top: 28px !important;
  color: #f1f3f9;
}

.sl-quote span {
  display: inline-block;
  margin-top: 8px;
}

.sl-contact {
  padding-bottom: clamp(28px, 3vw, 46px);
  position: relative;
}

.sl-contact-heading {
  position: relative;
  margin-bottom: 30px;
}

.sl-contact-heading h2 {
  font-size: clamp(24px, 3vw, 40px);
  margin-bottom: 9px;
}

.sl-contact-heading > p {
  font-size: 12px;
}

.sl-doodle {
  position: absolute;
  right: 2%;
  top: 120px;
  font-style: italic;
  font-weight: 700;
  transform: rotate(8deg);
  font-size: 18px;
  line-height: 1.1;
  color: #17243a;
  font-family: Kalam, cursive;
}

.sl-contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.35fr);
  gap: 34px;
  align-items: start;
}

.sl-contact-info {
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding: 14px 0;
}

.sl-contact-item {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sl-contact-item > span {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #5e43ff;
  color: #fff;
  font-size: 20px;
  flex: 0 0 40px;
}

.sl-contact-item .sl-whatsapp {
  background: #082d38;
  color: #31dfad;
}

.sl-contact-item small,
.sl-contact-item strong {
  display: block;
}

.sl-contact-item small {
  font-size: 11px;
  color: #7e91ac;
  margin-bottom: 3px;
}

.sl-contact-item strong {
  font-size: 11px;
  font-weight: 700;
  color: #15243b;
  overflow-wrap: anywhere;
}

.sl-form {
  padding: 20px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid #e9edf6;
  border-radius: 13px;
  box-shadow: 0 8px 25px #253c6510;
  display: flex;
  flex-direction: column;
  gap: 13px;
}

.sl-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: #536681;
}

.sl-form label b {
  display: inline;
  color: #ff5b67;
}

.sl-form input,
.sl-form select,
.sl-form textarea {
  font: 400 12px "DM Sans", sans-serif;
  color: #23354f;
  background: #fff;
  border: 1px solid #dce4f0;
  border-radius: 7px;
  padding: 11px 12px;
  width: 100%;
  max-width: 100%;
  outline: none;
}

.sl-form input:focus,
.sl-form select:focus,
.sl-form textarea:focus {
  border-color: #8067ff;
  box-shadow: 0 0 0 3px #8067ff18;
}

.sl-form input::placeholder,
.sl-form textarea::placeholder {
  color: #a4b2c6;
}

.sl-form textarea {
  resize: vertical;
  min-height: 75px;
}

.sl-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.sl-submit {
  width: 100%;
  font-size: 11px;
  padding: 12px;
}

.sl-response-note {
  font-size: 10px;
  color: #8b9bb1;
}

/* Secondary page footer */
.sl-footer {
  overflow: hidden;
  background: #06131c;
  color: #f4f6fb;
}

.sl-footer-hero {
  height: clamp(260px, 25vw, 420px);
  position: relative;
  overflow: hidden;
}

.sl-footer-hero > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 53%;
}

.sl-footer-logo {
  height: 30px;
}
.sl-footer-logo img {
  height: 30px;
}
.sl-footer-hero:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(3, 13, 20, 0.9) 0%, rgba(3, 13, 20, 0.68) 42%, rgba(3, 13, 20, 0.08) 100%);
}

.sl-footer-hero-copy {
  position: absolute;
  z-index: 1;
  left: clamp(24px, 7%, 100px);
  top: 22%;
  max-width: 480px;
}

.sl-footer-hero-copy h2 {
  font-size: clamp(23px, 2.2vw, 36px);
  margin-bottom: 12px;
  color: #fff;
}

.sl-footer-hero-copy p {
  font-size: 13px;
  line-height: 1.7;
  margin-bottom: 18px;
  color: #e0e5eb;
}

.sl-footer-bottom {
  display: grid;
  grid-template-columns: 1.3fr 0.8fr 1.3fr 0.8fr;
  gap: 28px;
  padding: 34px clamp(24px, 3vw, 50px) 42px;
  position: relative;
  min-height: 200px;
}

.sl-brand strong {
  font-size: 18px;
}

.sl-brand strong span {
  color: #a68cff;
}

.sl-brand p {
  font-size: 10px;
  line-height: 1.7;
  color: #9daabd;
  margin-top: 12px;
}

.sl-footer-links h4,
.sl-social h4 {
  font-size: 11px;
  margin-bottom: 12px;
  color: #fff;
}

.sl-footer-links a {
  display: block;
  text-decoration: none;
  color: #aeb9c8;
  font-size: 10px;
  margin: 5px 0;
}

.sl-social > div {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.sl-social a {
  font-weight: 800;
  font-size: 18px;
  text-decoration: none;
  color: #a58bff;
}

.sl-copyright {
  position: absolute;
  right: 28px;
  bottom: 12px;
  color: #8190a2;
  font-size: 9px;
}

/* Global overflow and layout safeguards */
.hero-copy,
.hero-visual,
.business-copy,
.business-image-wrap,
.section-heading,
.project-card,
.service-card,
.price-card,
.review-card,
.sl-contact-heading,
.sl-contact-info,
.sl-form {
  min-width: 0;
}

.hero h1,
.section-heading h2,
.business-band h2,
.sl-page h2 {
  overflow-wrap: anywhere;
}

.project-card img,
.review-person img,
.business-image-wrap img,
.hero-visual img,
.sl-promo img,
.sl-footer-hero img {
  max-width: 100%;
}

@media (min-width: 1600px) {
  .hero {
    min-height: 700px;
  }

  .section {
    padding-top: 76px;
    padding-bottom: 72px;
  }

  .service-card {
    padding: 28px 25px;
    min-height: 220px;
  }

  .project-card {
    padding: 13px 13px 18px;
  }

  .business-band {
    margin-top: 16px;
  }

  .price-card {
    padding: 36px 32px;
  }

  .review-card {
    padding: 26px;
  }
}

@media (max-width: 1200px) {
  .shubham-site {
    width: 100%;
  }

  .site-header {
    gap: 16px;
  }

  .main-nav {
    gap: 12px;
    font-size: 11px;
  }

  .hero {
    gap: 28px;
  }

  .business-band {
    gap: 28px;
  }

  .sl-page {
    max-width: 100%;
  }
}

@media (max-width: 1024px) {
  .site-header {
    gap: 12px;
    padding-inline: 3%;
  }

  .main-nav {
    gap: 11px;
    font-size: 10px;
  }

  .site-header .header-cta {
    padding-inline: 13px;
  }

  .hero {
    min-height: auto;
    padding: 58px 5%;
  }

  .hero h1 {
    font-size: clamp(34px, 4.5vw, 48px);
  }

  .hero-visual {
    min-height: 280px;
  }

  .hero-visual > img {
    max-height: 400px;
    object-fit: contain;
  }

  .service-grid,
  .project-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .business-band {
    padding: 38px 5%;
  }

  .pricing-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .price-card:last-child {
    grid-column: 1 / -1;
  }

  .review-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding-inline: 34px;
  }

  .sl-contact-grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 24px;
  }

  .sl-footer-bottom {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }
}

@media (max-width: 850px) {
  .site-header {
    padding: 12px 20px;
    gap: 10px;
  }

  .site-header .brand {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 17px;
  }

  .site-header .header-cta {
    min-height: 38px;
    padding-inline: 12px;
    font-size: 10px;
  }

  .nav-toggle {
    display: flex;
  }

  .site-header .main-nav {
    display: none;
    position: absolute;
    top: calc(100% + 8px);
    right: 16px;
    left: 16px;
    z-index: 60;
    width: auto;
    margin: 0;
    padding: 8px;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    background: #0a1a2a;
    box-shadow: 0 16px 35px rgba(0, 0, 0, 0.3);
    font-size: 13px;
  }

  .site-header .main-nav.is-open {
    display: flex;
  }

  .site-header .main-nav a {
    display: block;
    padding: 12px;
    border-radius: 8px;
    white-space: normal;
  }

  .site-header .main-nav a:hover,
  .site-header .main-nav a:focus-visible {
    background: rgba(255, 255, 255, 0.07);
    opacity: 1;
    outline: none;
  }

  .site-header .main-nav a.active::after {
    display: none;
  }

  .hero {
    grid-template-columns: 1fr;
    padding: 44px 24px 34px;
    gap: 26px;
  }

  .hero-copy {
    max-width: 700px;
  }

  .hero h1 {
    font-size: clamp(34px, 7vw, 52px);
  }

  .hero-copy > p {
    max-width: 700px;
  }

  .hero-visual {
    min-height: 0;
    width: min(100%, 600px);
    margin: 0 auto;
  }

  .hero-visual > img {
    position: relative;
    inset: auto;
    width: 100%;
    max-height: 400px;
    object-fit: contain;
  }

  .handwritten {
    right: 2%;
    top: 0;
  }

  .section {
    padding: 38px 24px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .service-grid,
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .service-card {
    padding: 22px 18px;
  }

  .project-image {
    height: clamp(130px, 25vw, 220px);
  }

  .business-band {
    grid-template-columns: 1fr;
    padding: 30px 24px;
    gap: 20px;
  }

  .business-image-wrap {
    width: min(100%, 520px);
    min-height: 0;
    margin: 0 auto;
  }

  .business-image-wrap img {
    max-height: 350px;
    object-fit: contain;
  }

  .benefit-list {
    gap: 18px;
  }

  .pricing-grid {
    gap: 16px;
  }

  .price-card {
    padding: 26px 22px;
  }

  .review-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .footer-top {
    align-items: flex-start;
    gap: 24px;
  }

  .footer-top nav {
    flex-wrap: wrap;
    gap: 12px 18px;
  }

  .sl-page {
    padding: 0;
  }

  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding: 30px 24px;
  }

  .sl-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 18px;
  }

  .sl-promo {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 18px;
  }

  .sl-promo > img {
    min-height: 170px;
    height: 100%;
  }

  .sl-style-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .sl-contact-grid {
    grid-template-columns: 1fr;
  }

  .sl-contact-info {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .sl-footer-hero {
    height: clamp(240px, 38vw, 310px);
  }

  .sl-footer-hero-copy {
    left: 6%;
    right: 6%;
    max-width: 440px;
  }

  .sl-footer-bottom {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 30px 24px 52px;
    gap: 20px;
  }

  .sl-copyright {
    right: 24px;
  }
}

@media (max-width: 560px) {
  .site-header {
    padding: 10px 14px;
  }

  .hero {
    padding: 36px 18px 28px;
    gap: 22px;
  }

  .hero h1 {
    font-size: clamp(31px, 9vw, 42px);
    line-height: 1.12;
    letter-spacing: -1px;
  }

  .hero-copy > p {
    font-size: 13px;
    line-height: 1.7;
  }

  .hero-actions {
    gap: 10px;
  }

  .hero-actions .button {
    flex: 1 1 145px;
    padding-inline: 14px;
    white-space: normal;
    text-align: center;
  }

  .hero-points {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 12px;
  }

  .hero-points > div {
    min-width: 0;
  }

  .hero-points small {
    white-space: normal;
  }

  .hero-visual {
    min-height: 0;
  }

  .handwritten {
    top: -10px;
    right: 0;
    font-size: 12px;
  }

  .handwritten span {
    font-size: 23px;
  }

  .section {
    padding: 32px 18px;
  }

  .section-heading {
    margin-bottom: 20px;
  }

  .section-heading h2,
  .business-band h2 {
    font-size: clamp(23px, 6.5vw, 30px);
    line-height: 1.2;
  }

  .section-heading p {
    font-size: 12px;
  }

  .desktop-break,
  .sl-desktop {
    display: none;
  }

  .service-grid,
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }

  .service-card {
    padding: 16px 12px;
    min-height: 0;
  }

  .service-card h3 {
    font-size: 12px;
    line-height: 1.4;
  }

  .service-card p {
    font-size: 11px;
    line-height: 1.55;
  }

  .icon-bubble {
    width: 38px;
    height: 38px;
    margin-bottom: 10px;
  }

  .project-card {
    padding: 7px 7px 11px;
  }

  .project-image {
    height: 120px;
  }

  .project-card h3 {
    white-space: normal;
    font-size: 11px;
    line-height: 1.4;
    margin: 9px 2px;
  }

  .tag-row {
    gap: 5px;
  }

  .tag-row span {
    font-size: 9px;
  }

  .project-actions {
    gap: 7px;
    margin-inline: 2px;
  }

  .small-button {
    flex: 1 1 auto;
    min-height: 32px;
    padding: 7px 8px;
    font-size: 9px;
  }

  .business-band {
    padding: 25px 18px;
  }

  .business-band h2 br {
    display: none;
  }

  .business-copy > p {
    font-size: 12px;
    line-height: 1.7;
  }

  .benefit-list {
    gap: 16px;
  }

  .benefit {
    align-items: flex-start;
    gap: 10px;
  }

  .benefit .icon-bubble {
    flex: 0 0 42px;
    width: 42px;
    height: 42px;
  }

  .benefit h3 {
    font-size: 12px;
  }

  .benefit p {
    font-size: 11px;
  }

  .pricing-section {
    margin-top: 8px;
  }

  .billing-switch {
    max-width: 100%;
    flex-wrap: wrap;
  }

  .pricing-grid {
    grid-template-columns: 1fr;
  }

  .price-card:last-child {
    grid-column: auto;
  }

  .price-card {
    padding: 23px 19px;
  }

  .review-grid {
    grid-template-columns: 1fr;
  }

  .review-card {
    padding: 20px;
  }

  .footer-top {
    flex-direction: column;
  }

  .footer-top nav {
    width: 100%;
  }

  .footer-bottom {
    gap: 12px;
    flex-wrap: wrap;
  }

  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding: 25px 17px;
    border-radius: 12px;
  }

  .sl-page h2 {
    font-size: clamp(23px, 6.5vw, 30px);
  }

  .sl-features {
    grid-template-columns: 1fr;
    gap: 17px;
    margin: 24px 0;
  }

  .sl-feature {
    align-items: center;
    gap: 11px;
  }

  .sl-feature-icon {
    width: 38px;
    height: 38px;
    flex-basis: 38px;
    font-size: 19px;
  }

  .sl-feature h3 {
    font-size: 12px;
  }

  .sl-feature p {
    font-size: 11px;
    line-height: 1.55;
  }

  .sl-promo {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 9px;
  }

  .sl-promo > img {
    width: 100%;
    height: 190px;
    min-height: 0;
    max-height: none;
  }

  .sl-promo-copy {
    padding: 10px 8px 14px;
  }

  .sl-promo-copy h3 {
    font-size: 18px;
  }

  .sl-promo-copy p {
    font-size: 12px;
  }

  .sl-style-cards {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .sl-style-card {
    padding: 20px 17px;
    min-height: 0;
  }

  .sl-style-card h3 {
    font-size: 17px;
  }

  .sl-style-card p,
  .sl-style-card ul {
    font-size: 11px;
  }

  .sl-quote {
    font-size: 12px;
    line-height: 1.7;
  }

  .sl-contact-heading {
    margin-bottom: 24px;
  }

  .sl-doodle {
    right: 0;
    top: auto;
    bottom: -20px;
    font-size: 14px;
  }

  .sl-contact-info {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .sl-contact-item strong {
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  .sl-form {
    padding: 13px;
  }

  .sl-form-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .sl-footer-hero {
    height: 255px;
  }

  .sl-footer-hero-copy {
    left: 18px;
    right: 18px;
    top: 18%;
    max-width: 310px;
  }

  .sl-footer-hero-copy h2 {
    font-size: 23px;
  }

  .sl-footer-hero-copy p {
    font-size: 12px;
  }

  .sl-footer-bottom {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 16px;
    padding: 25px 18px 52px;
  }

  .sl-copyright {
    left: 18px;
    right: 18px;
    bottom: 12px;
    font-size: 10px;
  }
}

@media (max-width: 420px) {
  .site-header {
    padding: 10px 12px;
    gap: 8px;
  }

  .site-header .brand {
    gap: 6px;
    font-size: 15px;
  }

  .site-header .brand-mark {
    font-size: 20px;
  }

  .site-header .header-cta {
    min-height: 36px;
    padding-inline: 9px;
    gap: 5px;
    font-size: 9px;
  }

  .nav-toggle {
    width: 36px;
    height: 36px;
    flex-basis: 36px;
  }

  .hero {
    padding-inline: 15px;
  }

  .hero h1 {
    font-size: 31px;
  }

  .section {
    padding-inline: 15px;
  }

  .business-band {
    padding-inline: 15px;
  }

  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding-inline: 14px;
  }

  .sl-footer-bottom {
    padding-inline: 14px;
  }
}

@media (max-width: 380px) {
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-actions .button {
    width: 100%;
    flex: auto;
  }

  .hero-points {
    grid-template-columns: 1fr;
  }

  .service-grid,
  .project-grid {
    grid-template-columns: 1fr;
  }

  .service-card {
    padding: 18px;
  }

  .project-image {
    height: 175px;
  }

  .project-actions {
    flex-direction: row;
  }

  .sl-footer-bottom {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px 12px;
  }

  .sl-social > div {
    gap: 8px;
  }
}

@media (max-width: 350px) {
  .site-header .header-cta {
    display: none;
  }
}

@media (max-width: 320px) {
  .hero h1 {
    font-size: 29px;
  }

  .hero-actions .button {
    font-size: 10px;
  }

  .service-grid,
  .project-grid,
  .pricing-grid,
  .review-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .sl-footer-bottom {
    grid-template-columns: 1fr;
  }
}

.header-site-logo {
  height: 30px;
}

.header-site-logo img {
  height: 30px;
}



















@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap");
:root {
  font-family: "DM Sans", Inter, Arial, sans-serif;
  color: #101b3d;
  background: #f7f9ff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  padding: 0;
  background: #f7f9ff;
}
a {
  color: inherit;
  text-decoration: none;
}
.shubham-site {
  width: min(1280px, calc(100% - 0px));
  margin: 0px auto;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(23, 40, 92, 0.08);
}
.button {
  min-height: 42px;
  padding: 0 22px;
  border-radius: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}
.button:hover,
.small-button:hover {
  transform: translateY(-2px);
}
.button-purple {
  color: #fff;
  background: linear-gradient(105deg, #493cff, #853cf3);
  box-shadow: 0 6px 16px rgba(104, 64, 255, 0.23);
}
.button-purple span,
.text-link span {
  font-size: 17px;
  line-height: 0;
}
.hero {
  min-height: 515px;
  background: radial-gradient(
    ellipse at 79% 55%,
    #17263b 0%,
    #071522 48%,
    #06111c 100%
  );
  color: #fff;
  display: grid;
  grid-template-columns: 1.04fr 0.96fr;
  align-items: center;

  padding: 11.7% 5%;
  position: relative;
  overflow: hidden;
}
.hero:before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    130deg,
    transparent 55%,
    rgba(115, 94, 255, 0.08)
  );
  pointer-events: none;
}
.hero-copy {
  position: relative;
  z-index: 2;
  max-width: 570px;
}
.eyebrow {
  display: inline-flex;
  align-items: center;
  border-radius: 20px;
  background: #eeebff;
  color: #5d4aff;
  padding: 4px 10px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
}
.hero .eyebrow {
  background: #e6ddff;
  color: #4f42b7;
}
.hero h1 {
  font-size: clamp(35px, 4.2vw, 57px);
  line-height: 1.05;
  letter-spacing: -1.5px;
  margin: 20px 0 18px;
  font-weight: 800;
  color: #ffffff;
}
.hero h1 span {
  color: #9b70ff;
}
.hero-copy > p {
  max-width: 490px;
  color: #e0e5ed;
  font-size: 14px;
  line-height: 1.75;
  margin: 0;
}
.hero-actions {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}
.button-outline {
  border: 1px solid #9565ff;
  color: #fff;
  background: transparent;
}
.hero-points {
  display: flex;
  gap: 25px;
  margin-top: 55px;
}
.hero-points > div {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}
.icon {
  width: 22px;
  height: 22px;
  flex: none;
}
.hero-points .icon {
  width: 27px;
  height: 27px;
  color: #fff;
}
.hero-points span {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.hero-points b {
  font-size: 11px;
  font-weight: 700;
}
.hero-points small {
  font-size: 9px;
  color: #c0cad9;
  white-space: nowrap;
}
.hero-visual {
  position: relative;
  align-self: stretch;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
}
.hero-visual > img {
  width: 100%;
  max-width: 650px;
  object-fit: contain;
  mix-blend-mode: screen;
  filter: drop-shadow(0 20px 25px rgba(0, 0, 0, 0.3));
  position: relative;
  left: 10px;
}
.handwritten {
  position: absolute;
  right: 0;
  top: 18px;
  z-index: 2;
  font-size: 17px;
  font-weight: 700;
  font-style: italic;
  line-height: 1.15;
  transform: rotate(10deg);
  color: #f0eaff;
  text-align: center;
  font:
    700 18px/1.2 Kalam,
    cursive;
  font-size: 18px;
}
.handwritten span {
  display: block;
  color: #a47bff;
  font-size: 34px;
  margin-left: 42px;
}
.section {
  padding: 37px 5.2% 34px;
  background: linear-gradient(120deg, #fff 0%, #f6f8ff 100%);
}
.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}
.section-heading h2,
.business-band h2 {
  font-size: clamp(23px, 2.3vw, 30px);
  line-height: 1.18;
  letter-spacing: -0.5px;
  margin: 8px 0 7px;
  font-weight: 800;
  color: #101b3d;
}
.section-heading p {
  font-size: 12px;
  line-height: 1.55;
  color: #7890b4;
  margin: 0;
}
.text-link {
  font-size: 11px;
  font-weight: 700;
  color: #4e3cff;
  display: flex;
  align-items: center;
  gap: 9px;
  white-space: nowrap;
}
.service-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 17px;
}
.service-card {
  border: 1px solid #e1e7fb;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  padding: 19px 17px 17px;
  box-shadow: 0 5px 14px rgba(29, 53, 105, 0.025);
  min-height: 185px;
}
.icon-bubble {
  width: 43px;
  height: 43px;
  border-radius: 50%;
  background: #f0edff;
  color: #5947ff;
  display: grid;
  place-items: center;
  margin-bottom: 13px;
}
.icon-bubble .icon {
  width: 23px;
  height: 23px;
}
.service-card h3,
.project-card h3,
.benefit h3,
.price-card h3 {
  font-size: 13px;
  line-height: 1.3;
  font-weight: 800;
  margin: 0 0 8px;
  color: #162344;
}
.service-card p {
  font-size: 11px;
  line-height: 1.65;
  color: #7890b4;
  margin: 0;
}
.portfolio-section {
  padding-top: 36px;
  background: linear-gradient(120deg, #f5f7ff, #fbfcff);
}
.project-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}
.project-card {
  padding: 9px 9px 13px;
  border: 1px solid #dce3fa;
  border-radius: 12px;
  background: #fff;
  min-width: 0;
  box-shadow: 0 5px 15px rgba(24, 43, 89, 0.025);
}
.project-image {
  width: 100%;
  height: 122px;
  object-fit: cover;
  display: block;
  border-radius: 7px;
  border: 1px solid #e2e6f1;
  background: #f1f4fa;
}
.project-card h3 {
  margin: 12px 3px 9px;
  font-size: 12px;
  white-space: nowrap;
}
.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin: 0 3px 12px;
}
.tag-row span {
  font-size: 9px;
  color: #5747ff;
  background: #f0edff;
  border-radius: 10px;
  padding: 4px 8px;
}
.project-actions {
  display: flex;
  gap: 6px;
  margin: 0 3px;
}
.small-button {
  font-size: 9px;
  line-height: 1;
  min-height: 28px;
  padding: 0 10px;
  border: 1px solid #cbd4ef;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: transform 0.2s;
}
.dark-button {
  background: #101c3e;
  color: #fff;
  border-color: #101c3e;
}
.business-band {
  margin: 12px 0 0;
  padding: 38px 5.2%;
  border-radius: 18px;
  background:
    radial-gradient(ellipse at 80% 25%, #ece6ff 0%, transparent 34%),
    linear-gradient(110deg, #f2f4ff 0%, #effaff 100%);
  display: grid;
  grid-template-columns: 1fr 0.8fr;
  gap: 38px;
  position: relative;
  overflow: hidden;
}
.business-copy {
  position: relative;
  min-width: 0;
}
.business-band h2 {
  font-size: clamp(23px, 2.5vw, 32px);
  margin: 10px 0 13px;
}
.business-copy > p {
  max-width: 460px;
  font-size: 12px;
  line-height: 1.7;
  color: #6c85ac;
  margin: 0 0 18px;
}
.business-image-wrap {
  min-height: 270px;
  max-width: 460px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 200px;
  margin-top: -40px;
}
.business-image-wrap img {
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.benefit-list {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: 12px 0;
}
.benefit {
  display: flex;
  align-items: center;
  gap: 16px;
}
.benefit .icon-bubble {
  margin: 0;
  width: 54px;
  height: 54px;
  flex: none;
  background: #f5f1ff;
}
.benefit h3 {
  font-size: 13px;
  margin-bottom: 6px;
}
.benefit p {
  font-size: 11px;
  line-height: 1.5;
  color: #7890b4;
  margin: 0;
}
.pricing-section {
  margin-top: 12px;
  border-radius: 17px;
  background: linear-gradient(120deg, #fbfcff, #f2f8ff);
}
.billing-switch {
  display: flex;
  align-items: center;
  background: #f0edff;
  border-radius: 22px;
  padding: 3px;
  color: #7563cc;
  font-size: 10px;
  white-space: nowrap;
}
.billing-switch span,
.billing-switch strong {
  padding: 8px 15px;
  border-radius: 20px;
  font-weight: 600;
}
.billing-switch strong {
  background: linear-gradient(100deg, #6248ff, #9b48ff);
  color: #fff;
}
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 19px;
}
.price-card {
  position: relative;
  border: 1px solid #dfe5f5;
  border-radius: 13px;
  background: #fff;
  padding: 25px 23px 20px;
  min-width: 0;
}
.price-card.popular {
  border: 1.5px solid #7853ff;
  box-shadow: 0 7px 20px rgba(92, 66, 255, 0.07);
}
.popular-label {
  position: absolute;
  top: -11px;
  left: 0;
  background: linear-gradient(100deg, #5b46ff, #a147ff);
  color: white;
  padding: 6px 15px;
  border-radius: 15px;
  font-size: 10px;
  font-weight: 700;
}
.price-card h3 {
  font-size: 15px;
  margin: 0 0 4px;
}
.plan-subtitle {
  font-size: 11px;
  color: #7890b4;
  margin: 0 0 20px;
}
.price {
  font-size: 27px;
  font-weight: 800;
  letter-spacing: -0.6px;
  color: #10203f;
  margin-bottom: 17px;
}
.price small {
  font-size: 10px;
  font-weight: 500;
  color: #7890b4;
  letter-spacing: 0;
}
.price-card ul {
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.price-card li {
  font-size: 11px;
  color: #6880a4;
  position: relative;
  padding-left: 20px;
  line-height: 1.35;
}
.price-card li:before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #20458d;
  font-weight: 800;
}
.price-card .button {
  width: 100%;
  min-height: 34px;
  font-size: 10px;
  border-radius: 10px;
}
.button-light {
  border: 1px solid #9b83ff;
  color: #5140ff;
  background: #fff;
}
.reviews-section {
  margin-top: 12px;
  border-radius: 17px;
  background: linear-gradient(120deg, #fbfcff, #f6f8ff);
  padding-bottom: 32px;
}
.review-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 17px;
}
.review-card {
  background: #fff;
  border: 1px solid #e0e7f8;
  border-radius: 12px;
  padding: 17px 20px;
  box-shadow: 0 5px 15px rgba(24, 43, 89, 0.025);
}
.review-person {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 13px;
}
.review-person img {
  width: 47px;
  height: 47px;
  object-fit: cover;
  border-radius: 50%;
  background: #e8edf6;
}
.review-person h3 {
  font-size: 11px;
  margin: 0 0 2px;
  color: #172444;
}
.review-person p {
  font-size: 10px;
  color: #8196b5;
  margin: 0 0 3px;
}
.stars {
  font-size: 12px;
  letter-spacing: 1px;
  color: #f5b83b;
}
.review-text {
  font-size: 11px;
  line-height: 1.7;
  color: #7890b4;
  margin: 0;
}
.site-footer {
  background: #061522;
  color: #fff;
  padding: 30px 5.2% 18px;
}
.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}
.footer-top > div:first-child p {
  font-size: 10px;
  color: #b6c3d2;
  margin: 10px 0 0;
}
.footer-top nav {
  display: flex;
  gap: clamp(12px, 1.8vw, 23px);
  font-size: 10px;
  color: #e1e7f1;
}
.footer-top nav a {
  white-space: nowrap;
}
.socials {
  display: flex;
  gap: 13px;
  align-items: center;
  color: #b48aff;
  font-weight: 800;
  font-size: 17px;
}
.socials a:last-child {
  font-size: 13px;
}
.footer-bottom {
  display: flex;
  justify-content: flex-end;
  margin-top: 19px;
  color: #9baabd;
  font-size: 9px;
}
.sl-page {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 12px;
  background: #fff;
  color: #102039;
  font-family: "DM Sans", sans-serif;
  font-size: 14px;
  line-height: 1.55;
  box-sizing: border-box;
}
.sl-page * {
  box-sizing: border-box;
}
.sl-page h2,
.sl-page h3,
.sl-page h4,
.sl-page p {
  margin-top: 0;
}
.sl-page h2,
.sl-page h3,
.sl-page h4 {
  font-family: "Manrope", "DM Sans", sans-serif;
  line-height: 1.25;
}
.sl-page h2 {
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.7px;
  margin-bottom: 12px;
}
.sl-page h3 {
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 12px;
}
.sl-page p {
  margin-bottom: 0;
}
.sl-benefits,
.sl-contact {
  background: linear-gradient(135deg, #f7f7ff 0%, #f0f5fc 100%);
  border-radius: 14px;
  padding: 42px 46px 30px;
  margin-bottom: 18px;
}
.sl-eyebrow {
  display: inline-block;
  color: #6445ff;
  background: #eeeaff;
  border-radius: 20px;
  padding: 4px 9px;
  font-size: 10px;
  font-weight: 700;
  margin-bottom: 9px;
}
.sl-intro,
.sl-styles-intro,
.sl-contact-heading > p {
  font-size: 13px;
  color: #667d9d;
}
.sl-features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px 34px;
  margin: 34px 0 38px;
}
.sl-feature {
  display: flex;
  align-items: center;
  gap: 14px;
}
.sl-feature-icon {
  width: 44px;
  height: 44px;
  flex: 0 0 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #e7e5ff;
  color: #503cff;
  font-size: 23px;
  font-weight: 700;
}
.sl-feature h3 {
  font-size: 13px;
  margin: 0 0 3px;
}
.sl-feature p {
  font-size: 11px;
  color: #6b809e;
}
.sl-promo {
  position: relative;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e7ecf7;
  border-radius: 13px;
  padding: 12px;
  display: grid;
  grid-template-columns: 39% 1fr;
  align-items: center;
  gap: 32px;
  box-shadow: 0 8px 30px rgba(39, 62, 110, 0.04);
}
.sl-promo > img {
  width: 100%;
  height: 100%;
  min-height: 190px;
  max-height: 220px;
  object-fit: cover;
  border-radius: 9px;
}
.sl-promo-copy {
  padding: 12px 8px;
}
.sl-promo-copy h3 {
  font-size: 20px;
  margin-bottom: 12px;
}
.sl-promo-copy p {
  font-size: 12px;
  color: #6a809e;
  margin-bottom: 18px;
}
.sl-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  text-decoration: none;
  border: 0;
  border-radius: 30px;
  padding: 11px 20px;
  background: linear-gradient(100deg, #673bff, #5540ff);
  color: white;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 5px 12px #5e43ff22;
}
.sl-button span {
  font-size: 16px;
  line-height: 10px;
}
.sl-spark {
  position: absolute;
  right: 11%;
  top: -17px;
  color: #583dff;
  font-size: 35px;
  transform: rotate(25deg);
}
.sl-styles {
  background: radial-gradient(
    ellipse at 100% 0%,
    #152433 0,
    #07131c 52%,
    #06121a 100%
  );
  color: #f7f8ff;
  border-radius: 12px;
  padding: 42px 46px 36px;
  margin-bottom: 18px;
}
.sl-eyebrow-dark {
  color: #f6f4ff;
  background: #242f43;
}
.sl-styles h2 {
  font-size: clamp(25px, 3vw, 34px);
  color: #fff;
}
.sl-styles-intro {
  color: #c1cad8;
  margin-bottom: 28px;
}
.sl-style-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.sl-style-card {
  border-radius: 12px;
  padding: 24px 22px 22px;
  min-height: 300px;
}
.sl-style-card-light {
  background: #fff;
  color: #13213a;
}
.sl-style-card-outline {
  border: 1px solid #8b9ab6;
  color: #f5f6ff;
  background: rgba(7, 19, 29, 0.15);
}
.sl-card-icon {
  width: 44px;
  height: 44px;
  border-radius: 11px;
  background: #eeeaff;
  color: #6244ff;
  display: grid;
  place-items: center;
  font-size: 23px;
  margin-bottom: 18px;
}
.sl-style-card-light .sl-card-icon {
  background: #6540ff;
  color: #fff;
}
.sl-style-card h3 {
  font-size: 18px;
  margin-bottom: 14px;
}
.sl-style-cardsH3 {
  color: #06121a;
}
.sl-style-cardsH3Sec {
  color: #fff;
}
.sl-style-card p {
  font-size: 12px;
  line-height: 1.7;
  color: #7b8ba5;
  margin-bottom: 15px;
}
.sl-style-card-outline p {
  color: #c2ccda;
}
.sl-style-card ul {
  list-style: none;
  padding: 0;
  margin: 0 0 18px;
  font-size: 11px;
}
.sl-style-card li:before {
  content: "✓";
  color: #6346ff;
  font-weight: 800;
  margin-right: 8px;
}
.sl-quote {
  text-align: center;
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 14px;
  margin-top: 28px !important;
  color: #f1f3f9;
}
.sl-quote span {
  display: inline-block;
  margin-top: 8px;
}
.sl-contact {
  padding: 40px 46px 35px;
  margin-bottom: 18px;
  position: relative;
}
.sl-contact-heading {
  position: relative;
  margin-bottom: 30px;
}
.sl-contact-heading h2 {
  font-size: clamp(24px, 3vw, 32px);
  margin-bottom: 9px;
}
.sl-contact-heading > p {
  font-size: 12px;
}
.sl-doodle {
  position: absolute;
  right: 2%;
  top: 120px;
  font-style: italic;
  font-weight: 700;
  transform: rotate(8deg);
  font-size: 18px;
  line-height: 1.1;
  color: #17243a;
  font:
    700 18px / 1.2 Kalam,
    cursive;
}
.sl-contact-grid {
  display: grid;
  grid-template-columns: 0.78fr 1.35fr;
  gap: 34px;
  align-items: start;
}
.sl-contact-info {
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding: 14px 0;
}
.sl-contact-item {
  display: flex;
  align-items: center;
  gap: 14px;
}
.sl-contact-item > span {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #5e43ff;
  color: white;
  font-size: 20px;
  flex: 0 0 40px;
}
.sl-contact-item .sl-whatsapp {
  background: #082d38;
  color: #31dfad;
}
.sl-contact-item small,
.sl-contact-item strong {
  display: block;
}
.sl-contact-item small {
  font-size: 11px;
  color: #7e91ac;
  margin-bottom: 3px;
}
.sl-contact-item strong {
  font-size: 11px;
  font-weight: 700;
  color: #15243b;
}
.sl-form {
  padding: 20px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid #e9edf6;
  border-radius: 13px;
  box-shadow: 0 8px 25px #253c6510;
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.sl-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: #536681;
}
.sl-form label b {
  display: inline;
  color: #ff5b67;
}
.sl-form input,
.sl-form select,
.sl-form textarea {
  font:
    400 11px "DM Sans",
    sans-serif;
  color: #23354f;
  background: #fff;
  border: 1px solid #dce4f0;
  border-radius: 7px;
  padding: 11px 12px;
  width: 100%;
  outline: none;
}
.sl-form input:focus,
.sl-form select:focus,
.sl-form textarea:focus {
  border-color: #8067ff;
  box-shadow: 0 0 0 3px #8067ff18;
}
.sl-form input::placeholder,
.sl-form textarea::placeholder {
  color: #a4b2c6;
}
.sl-form textarea {
  resize: vertical;
  min-height: 75px;
}
.sl-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.sl-submit {
  width: 100%;
  font-size: 11px;
  padding: 12px;
}
.sl-response-note {
  font-size: 10px;
  color: #8b9bb1;
}
.sl-footer {
  overflow: hidden;
  background: #06131c;
  color: #f4f6fb;
}
.sl-footer-hero {
  height: 340px;
  position: relative;
  overflow: hidden;
}
.sl-footer-hero > img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 53%;
  display: block;
}
.sl-footer-hero:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(3, 13, 20, 0.9) 0%,
    rgba(3, 13, 20, 0.68) 42%,
    rgba(3, 13, 20, 0.08) 100%
  );
}
.sl-footer-hero-copy {
  position: absolute;
  z-index: 1;
  left: 7%;
  top: 22%;
  max-width: 380px;
}
.sl-footer-hero-copy h2 {
  font-size: 28px;
  margin-bottom: 12px;
  color: #fff;
}
.sl-footer-hero-copy p {
  font-size: 13px;
  margin-bottom: 18px;
  color: #e0e5eb;
}
.sl-footer-bottom {
  display: grid;
  grid-template-columns: 1.3fr 0.8fr 1.3fr 0.8fr;
  gap: 28px;
  padding: 34px 42px 28px;
  position: relative;
  min-height: 200px;
}
.sl-brand strong {
  font-size: 18px;
}
.sl-brand strong span {
  color: #a68cff;
}
.sl-brand p {
  font-size: 10px;
  color: #9daabd;
  margin-top: 12px;
}
.sl-footer-links h4,
.sl-social h4 {
  font-size: 11px;
  margin-bottom: 12px;
  color: #fff;
}
.sl-footer-links a {
  display: block;
  text-decoration: none;
  color: #aeb9c8;
  font-size: 10px;
  margin: 5px 0;
}
.sl-social > div {
  display: flex;
  gap: 12px;
}
.sl-social a {
  font-weight: 800;
  font-size: 18px;
  text-decoration: none;
  color: #a58bff;
}
.sl-copyright {
  position: absolute;
  right: 28px;
  bottom: 12px;
  color: #8190a2;
  font-size: 9px;
}
img,
svg,
video,
canvas {
  max-width: 100%;
}
.shubham-site,
.sl-page {
  min-width: 0;
}
.shubham-site *,
.sl-page * {
  min-width: 0;
}
.hero-copy,
.hero-visual,
.business-copy,
.business-image-wrap,
.section-heading,
.project-card,
.service-card,
.price-card,
.review-card,
.sl-contact-heading,
.sl-contact-info,
.sl-form {
  min-width: 0;
}
.hero h1,
.section-heading h2,
.business-band h2,
.sl-page h2 {
  overflow-wrap: anywhere;
}
.project-card img,
.project-image img,
.review-person img,
.business-image-wrap img,
.hero-visual img,
.sl-promo img,
.sl-footer-hero img {
  display: block;
  max-width: 100%;
}
.sl-form input,
.sl-form select,
.sl-form textarea {
  width: 100%;
  max-width: 100%;
}
@media (max-width: 1200px) {
  .shubham-site {
    width: 100%;
  }
  .hero {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: 28px;
  }
  .hero-visual > img {
    width: 100%;
  }
  .business-band {
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.85fr);
    gap: 28px;
  }
  .sl-page {
    max-width: 100%;
  }
}
@media (max-width: 1024px) {
  .hero {
    min-height: auto;
    padding: 58px 5%;
  }
  .hero h1 {
    font-size: clamp(34px, 4.5vw, 48px);
  }
  .hero-visual {
    min-height: 280px;
  }
  .hero-visual > img {
    max-height: 400px;
    object-fit: contain;
  }
  .section {
    padding: 48px 5%;
  }
  .service-grid,
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .business-band {
    padding: 38px 5%;
  }
  .pricing-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .price-card:last-child {
    grid-column: 1 / -1;
  }
  .review-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding-inline: 34px;
  }
  .sl-contact-grid {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 24px;
  }
  .sl-contact-info {
    grid-template-columns: 1fr;
  }
  .sl-footer-bottom {
    grid-template-columns: 1.3fr 1fr 1fr;
    gap: 24px;
  }
}
@media (max-width: 768px) {
  .hero {
    display: grid;
    grid-template-columns: 1fr;
    padding: 44px 24px 34px;
    gap: 26px;
  }
  .hero-copy {
    max-width: 650px;
  }
  .hero h1 {
    font-size: clamp(34px, 7vw, 48px);
  }
  .hero-copy > p {
    max-width: 620px;
  }
  .hero-visual {
    min-height: 0;
    width: min(100%, 540px);
    margin: 0 auto;
  }
  .hero-visual > img {
    position: relative;
    inset: auto;
    width: 100%;
    max-height: 380px;
    object-fit: contain;
  }
  .handwritten {
    right: 2%;
    top: 0;
  }
  .section {
    padding: 38px 24px;
  }
  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }
  .service-grid,
  .project-grid {
    gap: 16px;
  }
  .service-card {
    padding: 22px 18px;
  }
  .project-image {
    height: clamp(130px, 25vw, 200px);
  }
  .business-band {
    grid-template-columns: 1fr;
    padding: 30px 24px;
    gap: 20px;
  }
  .business-image-wrap {
    width: min(100%, 480px);
    min-height: 0;
    margin: 0 auto;
  }
  .business-image-wrap img {
    max-height: 330px;
    object-fit: contain;
  }
  .benefit-list {
    gap: 18px;
  }
  .pricing-grid {
    gap: 16px;
  }
  .price-card {
    padding: 26px 22px;
  }
  .review-grid {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .footer-top {
    align-items: flex-start;
    gap: 24px;
  }
  .footer-top nav {
    flex-wrap: wrap;
    gap: 12px 18px;
  }
  .sl-page {
    padding: 0;
  }
  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding: 30px 24px;
  }
  .sl-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 18px;
  }
  .sl-promo {
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: 18px;
  }
  .sl-promo > img {
    min-height: 170px;
    height: 100%;
  }
  .sl-style-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .sl-contact-grid {
    grid-template-columns: 1fr;
  }
  .sl-contact-info {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .sl-form-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .sl-footer-hero {
    height: clamp(240px, 38vw, 310px);
  }
  .sl-footer-hero-copy {
    left: 6%;
    right: 6%;
    max-width: 440px;
  }
  .sl-footer-bottom {
    grid-template-columns: 1.2fr 1fr 1fr;
    padding: 30px 24px 52px;
    gap: 20px;
  }
  .sl-copyright {
    right: 24px;
  }
}
@media (max-width: 560px) {
  .hero {
    padding: 36px 18px 28px;
    gap: 22px;
  }
  .hero h1 {
    font-size: clamp(31px, 9vw, 42px);
    line-height: 1.12;
    letter-spacing: -1px;
  }
  .hero-copy > p {
    font-size: 13px;
    line-height: 1.7;
  }
  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .hero-actions .button {
    flex: 1 1 145px;
    padding-inline: 14px;
    white-space: normal;
    text-align: center;
  }
  .hero-points {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px 12px;
  }
  .hero-points > div {
    min-width: 0;
  }
  .hero-points small {
    white-space: normal;
  }
  .hero-visual {
    min-height: 0;
  }
  .handwritten {
    top: -10px;
    right: 0;
    font-size: 12px;
  }
  .handwritten span {
    font-size: 23px;
  }
  .section {
    padding: 32px 18px;
  }
  .section-heading {
    margin-bottom: 20px;
  }
  .section-heading h2,
  .business-band h2 {
    font-size: clamp(23px, 6.5vw, 30px);
    line-height: 1.2;
  }
  .section-heading p {
    font-size: 12px;
  }
  .desktop-break,
  .sl-desktop {
    display: none;
  }
  .service-grid,
  .project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }
  .service-card {
    padding: 16px 12px;
  }
  .service-card h3 {
    font-size: 12px;
    line-height: 1.4;
  }
  .service-card p {
    font-size: 11px;
    line-height: 1.55;
  }
  .icon-bubble {
    width: 38px;
    height: 38px;
    margin-bottom: 10px;
  }
  .project-card {
    padding: 7px 7px 11px;
  }
  .project-image {
    height: 120px;
  }
  .project-card h3 {
    white-space: normal;
    font-size: 11px;
    line-height: 1.4;
    margin: 9px 2px;
  }
  .tag-row {
    flex-wrap: wrap;
    gap: 5px;
  }
  .tag-row span {
    font-size: 9px;
  }
  .project-actions {
    flex-wrap: wrap;
    gap: 7px;
    margin-inline: 2px;
  }
  .small-button {
    flex: 1 1 auto;
    min-height: 32px;
    padding: 7px 8px;
    font-size: 9px;
    white-space: normal;
    text-align: center;
  }
  .business-band {
    padding: 25px 18px;
  }
  .business-band h2 br {
    display: none;
  }
  .business-copy > p {
    font-size: 12px;
    line-height: 1.7;
  }
  .benefit-list {
    gap: 16px;
  }
  .benefit {
    align-items: flex-start;
    gap: 10px;
  }
  .benefit .icon-bubble {
    flex: 0 0 42px;
    width: 42px;
    height: 42px;
  }
  .benefit h3 {
    font-size: 12px;
  }
  .benefit p {
    font-size: 11px;
  }
  .pricing-section {
    margin-top: 8px;
  }
  .billing-switch {
    max-width: 100%;
    flex-wrap: wrap;
  }
  .pricing-grid {
    grid-template-columns: 1fr;
  }
  .price-card:last-child {
    grid-column: auto;
  }
  .price-card {
    padding: 23px 19px;
  }
  .review-grid {
    grid-template-columns: 1fr;
  }
  .review-card {
    padding: 20px;
  }
  .footer-top {
    flex-direction: column;
  }
  .footer-top nav {
    width: 100%;
  }
  .footer-bottom {
    gap: 12px;
    flex-wrap: wrap;
  }
  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding: 25px 17px;
    border-radius: 12px;
  }
  .sl-page h2 {
    font-size: clamp(23px, 6.5vw, 30px);
  }
  .sl-features {
    grid-template-columns: 1fr;
    gap: 17px;
    margin: 24px 0;
  }
  .sl-feature {
    align-items: center;
    gap: 11px;
  }
  .sl-feature-icon {
    width: 38px;
    height: 38px;
    flex-basis: 38px;
    font-size: 19px;
  }
  .sl-feature h3 {
    font-size: 12px;
  }
  .sl-feature p {
    font-size: 11px;
    line-height: 1.55;
  }
  .sl-promo {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 9px;
  }
  .sl-promo > img {
    width: 100%;
    height: 190px;
    min-height: 0;
    max-height: none;
  }
  .sl-promo-copy {
    padding: 10px 8px 14px;
  }
  .sl-promo-copy h3 {
    font-size: 18px;
  }
  .sl-promo-copy p {
    font-size: 12px;
  }
  .sl-style-cards {
    grid-template-columns: 1fr;
    gap: 13px;
  }
  .sl-style-card {
    padding: 20px 17px;
    min-height: 0;
  }
  .sl-style-card h3 {
    font-size: 17px;
  }
  .sl-style-card p,
  .sl-style-card ul {
    font-size: 11px;
  }
  .sl-quote {
    font-size: 12px;
    line-height: 1.7;
  }
  .sl-contact-heading {
    margin-bottom: 24px;
  }
  .sl-doodle {
    right: 0;
    top: auto;
    bottom: -20px;
    font-size: 14px;
  }
  .sl-contact-info {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .sl-contact-item strong {
    font-size: 12px;
    overflow-wrap: anywhere;
  }
  .sl-form {
    padding: 13px;
  }
  .sl-form-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .sl-footer-hero {
    height: 255px;
  }
  .sl-footer-hero-copy {
    left: 18px;
    right: 18px;
    top: 18%;
    max-width: 310px;
  }
  .sl-footer-hero-copy h2 {
    font-size: 23px;
  }
  .sl-footer-hero-copy p {
    font-size: 12px;
  }
  .sl-footer-bottom {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 16px;
    padding: 25px 18px 52px;
  }
  .sl-copyright {
    left: 18px;
    right: 18px;
    bottom: 12px;
    font-size: 10px;
  }
}
@media (max-width: 380px) {
  .hero {
    padding-inline: 15px;
  }
  .hero h1 {
    font-size: 31px;
  }
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-actions .button {
    width: 100%;
    flex: auto;
  }
  .hero-points {
    grid-template-columns: 1fr;
  }
  .section {
    padding-inline: 15px;
  }
  .service-grid,
  .project-grid {
    grid-template-columns: 1fr;
  }
  .service-card {
    padding: 18px;
  }
  .project-image {
    height: 175px;
  }
  .project-actions {
    flex-direction: row;
  }
  .business-band {
    padding-inline: 15px;
  }
  .sl-benefits,
  .sl-contact,
  .sl-styles {
    padding-inline: 14px;
  }
  .sl-footer-bottom {
    grid-template-columns: 1fr 1fr;
    gap: 20px 12px;
    padding-inline: 14px;
  }
  .sl-social > div {
    gap: 8px;
    flex-wrap: wrap;
  }
}
@media (max-width: 320px) {
  .hero h1 {
    font-size: 29px;
  }
  .hero-actions .button {
    font-size: 10px;
  }
  .service-grid,
  .project-grid,
  .pricing-grid,
  .review-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .sl-footer-bottom {
    grid-template-columns: 1fr;
  }
}

.site-header {
  position: relative;
  z-index: 50;
  min-height: 70px;
  padding: 12px 5.1%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: #071522;
  color: #fff;
}
.site-header .brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.4px;
  white-space: nowrap;
}
.site-header .brand-mark {
  font-family: monospace;
  color: #9b70ff;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -3px;
  margin-right: 2px;
}
.main-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 1.6vw, 22px);
  font-size: 11px;
  font-weight: 600;
}
.main-nav a {
  position: relative;
  padding: 8px 0;
  opacity: 0.88;
  white-space: nowrap;
}
.main-nav a:hover {
  color: #b99aff;
  opacity: 1;
}
.main-nav a.active::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 2px;
  border-radius: 3px;
  background: #a27aff;
}
.site-header .header-cta {
  flex: 0 0 auto;
}
.nav-toggle {
  display: none;
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  padding: 10px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  cursor: pointer;
}
.nav-toggle span {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}
.nav-toggle.is-open span:first-child {
  transform: translateY(7px) rotate(45deg);
}
.nav-toggle.is-open span:nth-child(2) {
  opacity: 0;
}
.nav-toggle.is-open span:last-child {
  transform: translateY(-7px) rotate(-45deg);
}
@media (max-width: 1024px) {
  .site-header {
    gap: 12px;
    padding-inline: 3%;
  }
  .main-nav {
    gap: 11px;
    font-size: 10px;
  }
  .site-header .header-cta {
    padding-inline: 13px;
  }
}
@media (max-width: 850px) {
  .site-header {
    padding: 12px 20px;
    gap: 10px;
  }
  .site-header .brand {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 17px;
  }
  .site-header .header-cta {
    min-height: 38px;
    padding-inline: 12px;
    font-size: 10px;
  }
  .nav-toggle {
    display: flex;
  }
  .site-header .main-nav {
    display: none;
    position: absolute;
    top: calc(100% + 8px);
    right: 16px;
    left: 16px;
    z-index: 60;
    width: auto;
    margin: 0;
    padding: 8px;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 14px;
    background: #0a1a2a;
    box-shadow: 0 16px 35px rgba(0, 0, 0, 0.3);
    font-size: 13px;
  }
  .site-header .main-nav.is-open {
    display: flex;
  }
  .site-header .main-nav a {
    display: block;
    padding: 12px;
    border-radius: 8px;
    white-space: normal;
  }
  .site-header .main-nav a:hover,
  .site-header .main-nav a:focus-visible {
    background: rgba(255, 255, 255, 0.07);
    opacity: 1;
    outline: none;
  }
  .site-header .main-nav a.active::after {
    display: none;
  }
}
@media (max-width: 420px) {
  .site-header {
    padding: 10px 12px;
    gap: 8px;
  }
  .site-header .brand {
    gap: 6px;
    font-size: 15px;
  }
  .site-header .brand-mark {
    font-size: 20px;
  }
  .site-header .header-cta {
    min-height: 36px;
    padding-inline: 9px;
    gap: 5px;
    font-size: 9px;
  }
  .nav-toggle {
    width: 36px;
    height: 36px;
    flex-basis: 36px;
  }
}
@media (max-width: 350px) {
  .site-header .header-cta {
    display: none;
  }
}
