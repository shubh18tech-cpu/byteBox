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

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";

    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return (
    <div className="app-container">
      <AppRoutes />
    </div>
  );
}

export default App;
