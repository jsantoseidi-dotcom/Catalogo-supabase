import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import products from "./pages/products";
import NotFound from "./pages/not-found";
//dentro de routes, se não houver correspondência, renderiza o componente NotFound
<Route path="*" element={<NotFound />} />


export default function App() {
  return <>
  <nav>
    <Link to="/">jsantoseidi@gmail.com</Link> | 
    <Link to="/about">contacto</Link>
     <Link to="/products">products</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<products />} />
      
    </Routes></>;
}

