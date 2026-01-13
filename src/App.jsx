import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./componentes/Header";
import Nav from "./componentes/Nav";
import Footer from "./componentes/Footer";
import Home from "./pages/Home";
import Noticias from "./pages/Noticias";
import Mortandad from "./pages/Mortandad";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/mortandad" element={<Mortandad />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
export default App;
