import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";


function CozinhaPage() {
    const { user } = useContext(AuthContext); // vem do login/registo
  const [orders, setOrders] = useState([]);

  // Função para carregar encomendas
  const carregarEncomendas = () => {
    fetch("http://localhost:3000/orders")
      .then(res => res.json())
      .then(data => setOrders(data.orders));
  };

  useEffect(() => {
    carregarEncomendas();
  }, []);
// atualiza o estado das encomendas
  const atualizarEstado = (id, novoEstado) => {
    fetch(`http://localhost:3000/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: novoEstado })
    })
      .then(res => res.json())
      .then(() => {
        // volta a buscar todas as encomendas atualizadas
        carregarEncomendas();
      });
  };

  return (
    <div>
      <h2>Encomendas Pendentes</h2>
      <ul>
        {orders
          .filter(o => o.estado === "pendente")
          .map(order => (
            <li key={order.id}>
              Cliente: {order.cliente} — Pratos: {order.pratos.join(", ")}
              <br />
              <button onClick={() => atualizarEstado(order.id, "em preparação")}>
                Em preparação
              </button>
              <button onClick={() => atualizarEstado(order.id, "pronto")}>
                Pronto
              </button>
            </li>
          ))}
      </ul>

      <h2>Encomendas em Preparação</h2>
      <ul>
        {orders
          .filter(o => o.estado === "em preparação")
          .map(order => (
            <li key={order.id}>
              Cliente: {order.cliente} — Pratos: {order.pratos.join(", ")}
              <br />
              <button onClick={() => atualizarEstado(order.id, "pronto")}>
                Pronto
              </button>
            </li>
          ))}
      </ul>

      <h2>Encomendas Prontas</h2>
      <ul>
        {orders
          .filter(o => o.estado === "pronto")
          .map(order => (
            <li key={order.id}>
              Cliente: {order.cliente} — Pratos: {order.pratos.join(", ")}
            </li>
          ))}
      </ul>

      <Link to="/">Home</Link>
    </div>
  );
}

export default CozinhaPage;
