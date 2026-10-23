// import { Routes, Route } from "react-router-dom";

// import Home from "../pages/Home/Home";
// import AboutPage from "../webSection/aboutMe/AboutPage";

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/about" element={<AboutPage />} />
//     </Routes>
//   );
// };

// export default AppRoutes;

import { Routes, Route } from "react-router-dom";

// import Layout from "../layout/Layout";

import Main from "../pages/Home/Main";
// import Home from "../pages/Home/Home";
// import AboutPage from "../webSection/aboutMe/AboutPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* <Route element={<Layout />}> */}
      <Route>
        <Route path="/" element={<Main />} />
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/about" element={<AboutPage />} /> */}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
