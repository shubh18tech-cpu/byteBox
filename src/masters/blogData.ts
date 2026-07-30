export interface BlogPost {
  title: string;
  category: string;
  description: string;
  date: string;
  image: string;
}

export const blogs: BlogPost[] = [
  {
    title: "Building Scalable React Applications",
    category: "React Development",
    description:
      "Learn how to structure React applications with reusable components and clean architecture.",
    date: "July 2026",
    image: "../assets/images/blog.avif",
  },

  {
    title: "Improving Frontend Performance",
    category: "Performance",
    description:
      "Techniques to optimize React applications and improve user experience.",
    date: "June 2026",
    image: "../assets/images/blog.avif",
  },

  {
    title: "Creating Modern UI Systems",
    category: "UI / UX",
    description:
      "How design systems help developers build consistent interfaces.",
    date: "May 2026",
    image: "../assets/images/blog.avif",
  },
];
