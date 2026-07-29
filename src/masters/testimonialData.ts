// import type { IconType } from "react-icons";
// import { FaStar } from "react-icons/fa";

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Rahul Sharma",
    role: "Product Manager",
    company: "HDB Financial Services",
    message:
      "Shubham has excellent frontend skills and understands business requirements very well. His ability to build scalable and responsive applications is impressive.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=12",
  },

  {
    name: "Amit Verma",
    role: "Senior Software Engineer",
    company: "SOV Technologies",
    message:
      "A dedicated frontend developer who focuses on clean code, reusable components, and delivering quality user experiences.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=33",
  },

  {
    name: "Priya Singh",
    role: "UI/UX Designer",
    company: "Digital Agency",
    message:
      "Working with Shubham was a great experience. He converts designs into pixel-perfect responsive interfaces.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=47",
  },
];