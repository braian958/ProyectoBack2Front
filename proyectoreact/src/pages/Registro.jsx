import { useNavigate } from "react-router-dom";
import Boton from "../components/Botones";
import Input from "../components/Inputs";
import Usuario from "../components/TipoUsuario";
import { useState } from "react";
import { Contact } from "lucide-react";

function Record() {
  const navigate = useNavigate()
  const [correo, setCorreo] = useState("")
  const [usuario, setUsuario] = useState("")
  const [contraseña, setContraseña] = useState("")
  const [tipoUsuario, setTipoUsuario] = useState("")

  const [errores , setErrores] = useState({
    correo: "",
    usuario: "",
    contraseña: "",
    tipoUsuario: ""
  })

  function handleSubmit(e) {
    e.preventDefault()
    const Errores = {
      correo: correo.trim() === "" ? "El correo es obligatorio" : "",
      usuario: usuario.trim() === "" ? "El usuario es obligatorio" : "",
      contraseña: contraseña.trim() === "" ? "La contraseña es obligatoria" : "",
      tipoUsuario: tipoUsuario.trim() === "" ? "El tipo de usuario es obligatorio" : ""
    }

    setErrores(Errores)
    const hayErrores = Object.values(Errores).some(e => e !== "")
    if (!hayErrores) {
      navigate('/')
    }
  }
  return (
    <div
      style={{ minHeight: "100vh" }}
      className="d-flex align-items-center justify-content-center bg-light px-3 py-5"
    >
      <div className="w-100" style={{ maxWidth: "460px" }}>
        <div className="bg-white rounded-4 border overflow-hidden shadow-sm">
          <div style={{ height: "4px", background: "#534AB7" }} />
          <div className="p-4 p-sm-5">
            <h3 className="fw-500 mb-1">Crear cuenta</h3>
            <p className="text-muted small mb-4">
              Completa los datos para registrarte
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <Input
                  className="w-100"
                  label="Correo electrónico"
                  tipo="email"
                  placeholder="tucorreo@ejemplo.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  error={errores.correo}
                />
              </div>

              <div className="mb-3">
                <Input
                  className="w-100"
                  label="Usuario"
                  tipo="text"
                  placeholder="Nombre de usuario"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  error={errores.usuario}
                />
              </div>

              <div className="mb-3">
                <Input
                  className="w-100"
                  label="Contraseña"
                  tipo="password"
                  placeholder="Mínimo 8 caracteres"
                  value={contraseña}
                  onChange={(e) => setContraseña(e.target.value)}
                  error={errores.contraseña}
                />
              </div>

              <div className="mb-4">
                <Usuario  value={tipoUsuario}
                  onChange={(e) => setTipoUsuario(e.target.value)}
                  error={errores.tipoUsuario} className="w-100" />
              </div>

              <Boton type="submit" className="w-100" texto="Crear cuenta" />

              <p className="text-center text-muted small mt-3 mb-0">
                ¿Ya tienes cuenta?{" "}
                <a href="/login" className="text-decoration-none fw-500"
                  style={{ color: "#534AB7" }}>
                  Inicia sesión
                </a>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Record;