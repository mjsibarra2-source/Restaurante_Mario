import { Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <div>
<nav>
    <p>Nome do Restaurante</p>
</nav>

<Outlet/>

<footer>
    <p>Contactos do Restaurante</p>
</footer>
</div>
    )
}