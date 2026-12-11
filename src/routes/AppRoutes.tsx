// import { Routes, Route } from "react-router-dom";

// import Main from "../pages/Home/Main";
// import Projects from "../pages/Projects/Projects";

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route>
//         <Route path="/" element={<Main />} />
//         <Route path="/projects" element={<Projects />} />
//       </Route>
//     </Routes>
//   );
// };

// export default AppRoutes;


// App.tsx
import { useEffect } from "react";
import Main from "../pages/Home/Main";
import useScrollReveal from "../hooks/useScrollReveal";

function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  useScrollReveal();

  return (
    <div className="app-container">
      <Main />
    </div>
  );
}

export default App;