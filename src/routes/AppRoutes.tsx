import { Routes, Route } from "react-router-dom";

import Main from "../pages/Home/Main";

const AppRoutes = () => {
  return (
    <Routes>
      <Route>
        <Route path="/" element={<Main />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
