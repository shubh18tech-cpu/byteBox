import { Routes, Route } from "react-router-dom";

import Main from "../pages/Home/Main";
import Projects from "../pages/Projects/Projects";

const AppRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<Main />} />
        <Route path="/projects" element={<Projects />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
