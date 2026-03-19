import { Routes, Route } from 'react-router-dom'
import Record from '../pages/Registro.jsx'
import Login from '../pages/Inicio.jsx'
import App from '../App.jsx'


function AppRoute() {
  return (
    <Routes>
      <Route path="/"          element={<App />} />
      <Route path="/App"          element={<App />} />
      <Route path="/login"  element={<Login />} />
      <Route path="/Registro"  element={<Record />} />
      <Route path="/Inicio"    element={<Login />} />
    </Routes>
  )
}

export default AppRoute