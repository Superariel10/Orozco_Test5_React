import { BrowserRouter, Routes, Route } from "react-router-dom";

import RBNavbar from "./components/rb/RBNavbar";
import RBFooter from "./components/rb/RBFooter";
import HomeRB from "./pages/HomeRB";
import AboutRB from "./pages/AboutRB";
import UsuariosRB from "./pages/Usuarios";
import SueldoRB from "./pages/Sueldo";
import RegistroRB from "./pages/Registro";
import BonoRB from "./pages/Bono";

export default function App() {
  return (
    <BrowserRouter>
      <RBNavbar />

      <Routes>
        <Route path="/" element={<HomeRB />} />
        <Route path="/about" element={<AboutRB />} />
        <Route path="/bono" element={<BonoRB />} />
        <Route path="/registro" element={<RegistroRB />} />
        <Route path="/sueldo" element={<SueldoRB />} />
        <Route path="/usuarios" element={<UsuariosRB />} />
      </Routes>

      <RBFooter />
    </BrowserRouter>
  );
}