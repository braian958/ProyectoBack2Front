import { useState } from "react"
import Boton from "../components/Botones"
import Input from "../components/Inputs"

function Proveedor() {
  const [nombre, setNombre] = useState("")
  const [correo, setCorreo] = useState("")
  const [telefono, setTelefono] = useState("")
  const [direccion, setDireccion] = useState("")
  const [nit, setNit] = useState("")

  const [errores, setErrores] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    nit: ""
  })

  function handleSubmit(e) {
    e.preventDefault()

    const nuevosErrores = {
      nombre:    nombre.trim()    === "" ? "El nombre es obligatorio"    : "",
      correo:    correo.trim()    === "" ? "El correo es obligatorio"    : "",
      telefono:  telefono.trim()  === "" ? "El teléfono es obligatorio"  : "",
      direccion: direccion.trim() === "" ? "La dirección es obligatoria" : "",
      nit:       nit.trim()       === "" ? "El NIT es obligatorio"       : ""
    }

    setErrores(nuevosErrores)

    const hayErrores = Object.values(nuevosErrores).some(e => e !== "")
    if (!hayErrores) {
      console.log("Proveedor guardado:", { nombre, correo, telefono, direccion, nit })
    }
  }

  return (
    <div
      style={{ minHeight: "100vh" }}
      className="d-flex align-items-center justify-content-center bg-light px-3 py-5"
    >
      <div className="w-100" style={{ maxWidth: "500px" }}>
        <div className="bg-white rounded-4 border overflow-hidden shadow-sm">

          <div style={{ height: "4px", background: "#534AB7" }} />

          <div className="p-4 p-sm-5">
            <h3 className="fw-bold mb-1">Agregar Proveedor</h3>
            <p className="text-muted small mb-4">
              Completa los datos del nuevo proveedor
            </p>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <Input
                  label="Nombre del proveedor"
                  tipo="text"
                  placeholder="Ej: Distribuidora XYZ"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  error={errores.nombre}
                />
              </div>

              <div className="mb-3">
                <Input
                  label="NIT"
                  tipo="text"
                  placeholder="Ej: 900123456-7"
                  value={nit}
                  onChange={(e) => setNit(e.target.value)}
                  error={errores.nit}
                />
              </div>

              <div className="mb-3">
                <Input
                  label="Correo electrónico"
                  tipo="email"
                  placeholder="proveedor@ejemplo.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  error={errores.correo}
                />
              </div>

              <div className="mb-3">
                <Input
                  label="Teléfono"
                  tipo="tel"
                  placeholder="Ej: 3001234567"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  error={errores.telefono}
                />
              </div>

              <div className="mb-4">
                <Input
                  label="Dirección"
                  tipo="text"
                  placeholder="Ej: Calle 10 # 5-20, Bogotá"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  error={errores.direccion}
                />
              </div>

              <Boton type="submit" className="w-100" texto="Guardar Proveedor" />
            </form>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Proveedor