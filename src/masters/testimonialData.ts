export interface Testimonial {
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
  avatar: string;
}

import avatar1 from "../assets/images/hdbfs.png";
import avatar2 from "../assets/images/sovTech.jpg";
import avatar3 from "../assets/images/arnnima.jpg";
import avatar4 from "../assets/images/tradeArth.jpg";

export const testimonials: Testimonial[] = [
  {
    name: "Project Manager",
    role: "Project Manager",
    company: "HDB Financial Services",
    avatar: avatar1,
    rating: 5,
    message:
      "Shubham consistently delivered secure and scalable frontend solutions while working onsite. His ownership, technical decisions and API integration expertise helped us deliver enterprise features efficiently.",
  },

  {
    name: "Founder",
    role: "Founder",
    company: "SOV Technologies",
    avatar: avatar2,
    rating: 5,
    message:
      "Shubham demonstrated excellent frontend expertise and professionalism throughout the project. His attention to detail, clean architecture and commitment to quality exceeded our expectations.",
  },

  {
    name: "Founder",
    role: "Founder",
    company: "Arnnima Solution",
    avatar: avatar3,
    rating: 5,
    message:
      "Working with Shubham was a great experience. He transformed our requirements into a modern, responsive website with excellent performance, maintainability and user experience.",
  },

  {
    name: "Founder",
    role: "Founder",
    company: "TradeArth",
    avatar: avatar4,
    rating: 5,
    message:
      "Shubham is a dependable frontend developer who takes complete ownership of his work. His ability to solve complex UI challenges and deliver scalable solutions makes him a valuable team member.",
  },
];
