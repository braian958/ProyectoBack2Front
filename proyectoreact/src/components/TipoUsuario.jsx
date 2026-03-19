function Usuario({ className, value, onChange, error }) {
  return (
    <>
      <label htmlFor="tipoUsuario">Tipo de Usuario</label>
      <select
        id="tipoUsuario"
        name="tipoUsuario"
        value={value}
        onChange={onChange}
        className={`form-control ${className} ${error ? "is-invalid" : ""}`}
      >
        <option value="">-- Selecciona un tipo --</option>  
        <option value="Admin">Administrativo</option>
        <option value="Nor">Normal</option>
      </select>
      {error && <div className="invalid-feedback">{error}</div>}
    </>
  );
}

export default Usuario