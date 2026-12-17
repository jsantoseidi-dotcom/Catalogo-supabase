

import { Link } from "react-router-dom";
import DinoGame from "../components/Dino-game.jsx";

export default function NotFound() {
  return (
    <main style={{ textAlign: "center" }}>
      <h1>404 — Página não encontrada</h1>
      <DinoGame />
      <p>Clique no jogo e pressione Espaço.</p>
      <Link to="/">Voltar ao início</Link>
    </main>
  );
}

