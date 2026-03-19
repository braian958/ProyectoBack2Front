function Input({ label, tipo, placeholder, className = "", error = "" , onChange= "", value}) {
  return (
    <div>
      <label>{label}</label>
      <input
        type={tipo}
        placeholder={placeholder}
        className={`form-control ${className} ${error ? "is-invalid" : ""}`}
        onChange={onChange}
        value={value}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}

export default Input