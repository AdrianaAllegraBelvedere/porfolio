import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WebService from "./pages/WebService";
import BrandingService from "./pages/BrandingService";
import FullService from "./pages/FullService";

function App() {
  const location = useLocation();

  const servicePaths = [
    "/servicios/web",
    "/servicios/branding",
    "/servicios/full",
  ];

  const isServicePage = servicePaths.includes(location.pathname);

  return (
    <>
      {!isServicePage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios/web" element={<WebService />} />
        <Route path="/servicios/branding" element={<BrandingService />} />
        <Route path="/servicios/full" element={<FullService />} />
      </Routes>
    </>
  );
}

export default App;