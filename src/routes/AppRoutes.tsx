import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Navbar from "../layout/navbar/Navbar";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/navbar" element={<Navbar />} />
    </Routes>
  );
};

export default AppRoutes;
