import type { IconType } from "react-icons";

import {
  FaCode,
  FaMobileAlt,
  FaPlug,
  FaRocket,
  FaLayerGroup,
  FaShieldAlt,
} from "react-icons/fa";

export interface Service {
  title: string;
  description: string;
  icon: IconType;
}

export const services: Service[] = [
  {
    title: "Frontend Development",
    description:
      "Building scalable and responsive web applications using modern frontend technologies.",
    icon: FaCode,
  },

  {
    title: "UI Implementation",
    description:
      "Converting designs into pixel-perfect, interactive and user-friendly interfaces.",
    icon: FaMobileAlt,
  },

  {
    title: "API Integration",
    description:
      "Integrating secure REST APIs, authentication flows and dynamic data handling.",
    icon: FaPlug,
  },

  {
    title: "Performance Optimization",
    description:
      "Improving application speed, rendering performance and overall user experience.",
    icon: FaRocket,
  },

  {
    title: "Component Architecture",
    description:
      "Building reusable, scalable and maintainable frontend components with clean architecture.",
    icon: FaLayerGroup,
  },

  {
    title: "Authentication & Security",
    description:
      "Implementing secure login flows, role-based access and token-based authentication systems.",
    icon: FaShieldAlt,
  },
];
