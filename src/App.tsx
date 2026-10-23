// import AppRoutes from "./routes/AppRoutes";
// import "./App.css";

// function App() {
//   return (
//     <>
//       <div className="app-container">
//         <AppRoutes />
//       </div>
//     </>
//   );
// }

// export default App;

import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";
import useScrollReveal from "./hooks/useScrollReveal";

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  useScrollReveal();

  return (
    <div className="app-container">
      <AppRoutes />
    </div>
  );
}

export default App;
