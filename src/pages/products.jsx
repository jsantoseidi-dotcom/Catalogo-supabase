import { useState, useEffect } from "react";
import { supabase } from "../supabase";
export default function Products() {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState("");
  async function carregarProdutos() {
    const { data, error } = await supabase.from("produtos").select("*");
    if (error) { setErro(error.message); return; }
    setProdutos(data); setErro("");
  }
  useEffect(() => { carregarProdutos(); }, []);
  async function eliminarProduto(id) {
    const { data, error } = await supabase.from("produtos")
      .delete().eq("id", id).select("id");
    if (error || !data?.length) { setErro(error?.message || "Sem permissão ou registo inexistente"); return; }
    await carregarProdutos();
  }
return <main><h1>Produtos</h1>
    <p>Total: {produtos.length}</p><p role="alert">{erro}</p>
    <ul>{produtos.map(p => <li key={p.id}>
      {p.title} — {p.price} € {" "}
      <button onClick={() => eliminarProduto(p.id)}>Eliminar</button>
    </li>)}</ul></main>;
}
