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