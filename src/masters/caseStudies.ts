import collectionImg from "../../assets/images/collection-app.png";
import referralImg from "../../assets/images/rcu-alert-portal.png";
import performanceImg from "../../assets/images/performance.png";

export interface CaseStudy {
  id: number;
  title: string;
  image: string;
  points: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Collection App",
    image: collectionImg,
    points: [
      "Developed a scalable enterprise collection management platform for HDB Financial Services.",
      "Built reusable React components with TypeScript and Redux Toolkit for faster development.",
      "Integrated secure authentication, REST APIs and responsive dashboards with optimized performance.",
    ],
  },
  {
    id: 2,
    title: "RCU Alert Portal",
    image: referralImg,
    points: [
      "Designed a secure role-based portal with authentication and protected routes.",
      "Implemented reusable layouts, API abstraction and optimized navigation using RTK Query.",
      "Improved maintainability, deployment workflow and overall frontend architecture.",
    ],
  },
  {
    id: 3,
    title: "Frontend Performance Optimization",
    image: performanceImg,
    points: [
      "Reduced unnecessary re-renders through component optimization and memoization.",
      "Improved application loading speed with code splitting and lazy loading.",
      "Enhanced user experience by optimizing bundle size and API request handling.",
    ],
  },
];
