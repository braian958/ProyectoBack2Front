import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Boton from "../components/Botones.jsx";
import Input from "../components/Inputs.jsx";
import Usuario from "../components/TipoUsuario.jsx";
import chevignon from "../assets/chevignon.png";

function Login() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [tipoUsuario, setTipoUsuario] = useState("")  

  const [errores, setErrores] = useState({
    usuario: "",
    contrasena: "",
    tipoUsuario: ""  
  })

  function handleSubmit(e) {
    e.preventDefault()
    const nuevosErrores = {
      usuario:     usuario.trim()     === "" ? "El usuario es obligatorio"        : "",
      contrasena:  contrasena.trim()  === "" ? "La contraseña es obligatoria"     : "",
      tipoUsuario: tipoUsuario.trim() === "" ? "El tipo de usuario es obligatorio": ""
    }

    setErrores(nuevosErrores)
    const hayErrores = Object.values(nuevosErrores).some(e => e !== "")
    if (!hayErrores) {
      navigate(`/?tipo=${tipoUsuario}`)  
    }
  }
  return (
    <div
      style={{ minHeight: "100vh" }}
      className="d-flex align-items-center justify-content-center bg-light px-3 py-4"
    >
      <div
        className="w-100 d-flex container-xl border rounded overflow-hidden bg-white shadow-lg"
        style={{ maxWidth: "900px" }}
      >
        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column gap-3 p-4 col-12 col-md-6 justify-content-center"
        >
          <h3 className="fs-4 fw-bold">Inicio de Sesión</h3>
          <Input
            className="w-100"
            label="Nombre de usuario"
            tipo="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            error={errores.usuario}
          />
          <Input
            className="w-100"
            label="Contraseña"
            tipo="password"
            placeholder="••••••"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            error={errores.contrasena}
          />
          <Usuario
            className="w-100"
            value={tipoUsuario}
            onChange={(e) => setTipoUsuario(e.target.value)}
            error={errores.tipoUsuario}
          />
          <a href="/recuperar" className="small">¿Olvidaste la contraseña?</a>
          <a href="/register" className="small">No tengo cuenta</a>
          <Boton type="submit" className="w-100 mt-2" texto="Ingresar" />
        </form>

        <div className="d-none d-md-block col-md-6">
          <img src={chevignon} className="w-100 h-100 object-fit-cover" alt="login" />
        </div>
      </div>
    </div>
  );
}

export default Login;