import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/typography.css";
import "./styles/layout.css";
import "./styles/buttons.css";
import "./styles/utilities.css";
import "./styles/globals.css";


import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename="/byteBox">
      <App />
    </BrowserRouter>
  </StrictMode>
);