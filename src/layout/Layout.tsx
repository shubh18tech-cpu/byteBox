import { Outlet } from "react-router-dom";
import Navbar from "../webSection/navbar/Navbar";
import Footer from "../webSection/footer/Footer";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
