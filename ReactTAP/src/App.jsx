import { AuthProvider } from "./contexts/AuthContext";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage";
import RootLayout from "./components/Layouts/RootLayout";
import ErrorPage from "./pages/ErrorPage";
import GestorPage from "./pages/GestorPage";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import RouteForGestor from "./protectedRoutes/RouteForGestor";
import RouteForCliente from "./protectedRoutes/RouteForCliente";
import ClientePage from "./pages/ClientePage";
import CozinhaPage from "./pages/CozinhaPage";
import RouteForCozinha from "./protectedRoutes/RouteForCozinha";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/gestor", element: <RouteForGestor element={<GestorPage />} /> },
      { path: "/cliente", element: <RouteForCliente element={<ClientePage />} /> },
      { path: "/register", element: <Signup /> },
      { path: "/login", element: <Login /> },
      { path: "/cozinha", element: <RouteForCozinha element={<CozinhaPage />}/> }
    ],
  },
]);

function App() {
  return (
    <div>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  );
}

export default App;
