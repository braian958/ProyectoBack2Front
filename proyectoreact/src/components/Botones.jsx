function Boton({ texto, className }) {  
  return (
    <>
        <button className={`btn btn-primary ${className}`}>{texto}</button>
    </>
  )
}

export default Boton