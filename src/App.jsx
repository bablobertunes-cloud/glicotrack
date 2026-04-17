import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import NovaLeitura from "./pages/NovaLeitura";
import Graficos from "./pages/Graficos";
import Configuracoes from "./pages/Configuracoes";

function Privada({ children }) {
  return <PrivateRoute>{children}</PrivateRoute>;
}

export default function App() {
  return (
    <ChakraProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Privada><Dashboard /></Privada>} />
            <Route path="/nova-leitura" element={<Privada><NovaLeitura /></Privada>} />
            <Route path="/graficos" element={<Privada><Graficos /></Privada>} />
            <Route path="/configuracoes" element={<Privada><Configuracoes /></Privada>} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ChakraProvider>
  );
}
