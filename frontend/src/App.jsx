import { Routes, Route } from 'react-router'
import './App.css'
import { Login } from './pages/Login'
import { Panel } from './pages/Panel'
import { RutaProtegida } from './componentes/RutaProtegida.jsx';

export const App = () => {
  return (
    <Routes>
      {/* Portada provisional: la tarea 7 la sustituye */}
      <Route path="/" element={<p>Portada provisional</p>} />

      <Route path="/login" element={<Login />} />

      {/* Panel privado: solo se ve con sesión */}
      <Route
        path="/panel"
        element={
          <RutaProtegida>
            <Panel />
          </RutaProtegida>
        }
      />
    </Routes>
  );
};


