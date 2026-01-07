import { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function HomePage() {
  const location = useLocation();
  const message = location.state?.message;

  const { logout, user } = useContext(AuthContext);

  return (
    <div>
      {message && <p>{message}</p>}

      <h3>O meu Restaurante</h3>

      {user && user.role == "gestor" && <Link to="/gestor">Gestor</Link>}
      <br />
      {user && user.role == "cliente" && <Link to="/cliente">Cliente</Link>}
      <br></br>
      {user && user.role == "cozinha" && <Link to="/cozinha">Cozinha</Link>}
      <br />

      {!user ? (
        <div>
          <Link to="/login">Login</Link>
          <br />
          <Link to="/register">Registo</Link>
        </div>
      ) : (
        <div>
          <br />
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  );
}
