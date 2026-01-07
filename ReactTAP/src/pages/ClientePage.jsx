import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

function ClientePage() {
  const { user } = useContext(AuthContext); // vem do login/registo
  const [menu, setMenu] = useState(null);
  const [selecionados, setSelecionados] = useState([]);
  const [historico, setHistorico] = useState([]); // novo estado para histórico

  // carregar menu
  useEffect(() => {
    fetch("http://localhost:3000/menu")
      .then(res => res.json())
      .then(data => setMenu(data.menu)); // data.menu já é um objeto
  }, []);

  // selecionar pratos
  const togglePrato = (prato) => {
    setSelecionados(prev =>
      prev.includes(prato) ? prev.filter(p => p !== prato) : [...prev, prato]
    );
  };

  // enviar encomenda
  const enviarEncomenda = () => {
    fetch("http://localhost:3000/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        cliente: user.name,   // dinâmico, vem do registo/login
        email: user.email,    // guarda também email para histórico
        pratos: selecionados
      })
    })
      .then(res => res.json())
      .then(data => alert("Encomenda enviada!"));
  };

  // carregar histórico de encomendas do cliente
  const carregarHistorico = async () => {
    console.log("USER ATUAL:", user);          // Verifica se user existe
  console.log("EMAIL DO USER:", user.email); // Verifica se o email existe

    const res = await fetch(`http://localhost:3000/orders/${user.email}`);
    const data = await res.json();
    setHistorico(data);
  };
      //garantir que ha user antes de carregar historico, ou neste caso user email é mais importante pois está a mostrar como undifined
    useEffect(() => {
    if (user && user.email) {
      carregarHistorico();
    }
  }, [user]);


  if (!menu) return <p>A carregar menu...</p>;

  return (
    <div>
      <h2>Menu do Dia</h2>

      <h3>Entradas</h3>
      <ul>
        {menu.entradas.map((prato, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={selecionados.includes(prato)}
                onChange={() => togglePrato(prato)}
              />
              {prato}
            </label>
          </li>
        ))}
      </ul>

      <h3>Prato Principal</h3>
      <ul>
        {menu.pratoPrincipal.map((prato, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={selecionados.includes(prato)}
                onChange={() => togglePrato(prato)}
              />
              {prato}
            </label>
          </li>
        ))}
      </ul>

      <h3>Sobremesas</h3>
      <ul>
        {menu.sobremesas.map((prato, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={selecionados.includes(prato)}
                onChange={() => togglePrato(prato)}
              />
              {prato}
            </label>
          </li>
        ))}
      </ul>

      <button onClick={enviarEncomenda}>Enviar Encomenda</button>
      <button onClick={carregarHistorico}>Ver Histórico</button>

      {historico.length > 0 && (
        <div>
          <h3>As minhas encomendas</h3>
          {historico.map(order => (
            <div key={order.id}>
              <p>Pratos: {order.pratos.join(", ")}</p>
              <p>Estado: {order.estado}</p>
            </div>
          ))}
        </div>
      )}

      <Link to="/">Home</Link>
    </div>
  );
}

export default ClientePage;
