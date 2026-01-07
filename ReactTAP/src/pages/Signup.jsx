import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Signup() {
  const [passwordsAreNotEqual, setpasswordsAreNotEqual] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    //faz as validações
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    if (data.password != data.confirmPassword) {
      setpasswordsAreNotEqual(true);
    } else {
      //enviar dados para API
      const user = {
  email: data.email,
  password: data.password,
  name: data["first-name"] + " " + data["last-name"], // usa os nomes corretos dos inputs
  role: data.role,
  termsAccepted: data.terms === "on",

      };
fetch("http://localhost:3000/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(user),
})
  .then(res => {
    if (!res.ok) {
      throw new Error("Erro no signup");
    }
    return res.json();
  })
  .then(data => {
    console.log("Signup response:", data);
    navigate("/", { state: { message: "Utilizador registado com sucesso!" } });
  })
  .catch(err => console.error("Erro no signup:", err));
    }
  }

  return (
    <form onSubmit={handleSubmit} action="/backend">
      <h2>Bemvindo ao Nosso Restaurante!</h2>
      <p>Regista-te para poderes usufruir dos melhores pratos tradicionais portugueses</p>

      <div className="control">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required />
      </div>

      <div className="control-row">
        <div className="control">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" required />
        </div>
        <div className="control">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            id="confirm-password"
            type="password"
            name="confirmPassword"
            required
          />
        </div>
        {passwordsAreNotEqual && <p>Atenção que as passwords não coincidem</p>}
      </div>

      <hr />

      <div className="control-row">
        <div className="control">
          <label htmlFor="first-name">Primeiro Nome</label>
          <input type="text" id="first-name" name="first-name" required />
        </div>

        <div className="control">
          <label htmlFor="last-name">Apelido</label>
          <input type="text" id="last-name" name="last-name" required />
        </div>
      </div>

      <div className="control">
        <label htmlFor="phone">Tipo de Usuário</label>
        <select id="role" name="role" required>
          <option value="gestor">Gestor</option>
          <option value="cliente">Cliente</option>
          <option value="cozinha">Cozinha</option>

        </select>
      </div>
      <div className="control">
        <label htmlFor="terms-and-conditions">
          <input
            required
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
          />
          I agree to the terms and conditions
        </label>
      </div>

      <p className="form-actions">
        <button type="submit" className="button">
          Sign up
        </button>
        <br></br>
        <Link to="/">Home</Link>
      </p>
    </form>
  );
}
