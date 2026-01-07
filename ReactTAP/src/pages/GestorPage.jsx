import { useState, useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Link } from "react-router-dom";

function GestorPage() {
  const { user } = useContext(AuthContext);
  const [entradas, setEntradas] = useState("");
  const [pratoPrincipal, setPratoPrincipal] = useState("");
  const [sobremesas, setSobremesas] = useState("");

  const enviarMenu = () => {
    // transforma strings em arrays, separando por vírgula
    const entradasArray = entradas.split(",").map(p => p.trim());
    const pratoPrincipalArray = pratoPrincipal.split(",").map(p => p.trim());
    const sobremesasArray = sobremesas.split(",").map(p => p.trim());

    fetch("http://localhost:3000/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        entradas: entradasArray,
        pratoPrincipal: pratoPrincipalArray,
        sobremesas: sobremesasArray
      })
    })
      .then(res => res.json())
      .then(data => alert(data.message));
  };

  if (!user || user.role !== "gestor") {
    return <h2>Acesso negado — apenas gestores podem inserir menu.</h2>;
  }

  return (
    <div>
      <h2>Inserir Menu</h2>
      <label>
        Entradas (separadas por vírgula):
        <input value={entradas} onChange={e => setEntradas(e.target.value)} />
      </label>
      <br />
      <label>
        Prato Principal (separados por vírgula):
        <input value={pratoPrincipal} onChange={e => setPratoPrincipal(e.target.value)} />
      </label>
      <br />
      <label>
        Sobremesas (separadas por vírgula):
        <input value={sobremesas} onChange={e => setSobremesas(e.target.value)} />
      </label>
      <br />
      <button onClick={enviarMenu}>Guardar Menu</button>
      <br></br>
      <Link to="/">Home</Link>
    </div>
  );
}

export default GestorPage;