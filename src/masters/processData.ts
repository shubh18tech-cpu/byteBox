export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "Analyzing requirements, business goals and project expectations.",
  },

  {
    step: "02",
    title: "Plan & Design",
    description:
      "Creating component structure, UI approach and technical strategy.",
  },

  {
    step: "03",
    title: "Develop",
    description:
      "Building scalable, reusable and maintainable frontend solutions.",
  },

  {
    step: "04",
    title: "Test & Deliver",
    description:
      "Testing functionality, optimizing performance and deploying solutions.",
  },
];
