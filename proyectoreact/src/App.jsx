import { useSearchParams } from 'react-router-dom'  // ← import nuevo
import NavVar from "./components/Nav";
import chevignon from "./assets/chevignon2.jpg";
import Card from "./components/Cars";
import Info from "./components/Informacion";
import Footer from "./components/Foteers";
import "../src/App.css";
import chevignoncard from './assets/chevignon.png'
import chevignoncard1 from './assets/chevignon4.png'
import chevignoncard2 from './assets/chevignon5.png'
import chevignoncard3 from './assets/chevignon6.png.webp'

function App() {
  const [searchParams] = useSearchParams()              // ← lee la URL
  const tipoUsuario = searchParams.get("tipo") || ""   // ← obtiene "Admin" o "Nor"

  return (
    <>
      {/* ← Le pasa el tipo al navbar */}
      <NavVar tipoUsuario={tipoUsuario} />

      <div
        className="w-100 position-relative"
        style={{ marginTop: "70px" }}
        id="content"
      >
        <img
          className="w-100 object-fit-cover"
          style={{ height: "88vh" }}
          src={chevignon}
          alt="Chevignon Banner"
          id="ImgP"
        />
        <div id="texto">
          <h1 id="vendedores">CHEVIGNON</h1>
          <p id="vendedores2">
            Marca del universo casual-jeanswear en permanente evolución. Fusiona
            la practicidad norteamericana con la sofisticación europea.
            Colecciones diseñadas y desarrolladas por expertos, donde el denim y
            el cuero, son los protagonistas indiscutibles que permanecen en el
            tiempo.
          </p>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-5 justify-content-center">
          <div className="d-flex justify-content-center px-4">
            <h2 style={{ textWrap: "balance", maxWidth: "800px", textAlign: "center" }}>
              En Chevignon nos dedicamos a crear piezas atemporales que celebran
              una historia compartida.
            </h2>
          </div>
          <div id="card1" className="col-11 col-sm-5 col-lg-3">
            <Card img={chevignoncard} texto={"Hola1"} />
          </div>
          <div className="col-11 col-sm-5 col-lg-3">
            <Card img={chevignoncard1} texto={"Hola2"} />
          </div>
          <div className="col-11 col-sm-5 col-lg-3">
            <Card img={chevignoncard2} texto={"Hola3"} />
          </div>
          <div className="col-11 col-sm-5 col-lg-3">
            <Card img={chevignoncard3} texto={"Hola4"} />
          </div>
        </div>
      </div>
      <div className="w-100 d-flex">
        <Info
          texto3={"Referente del mundo jeanswear..."}
          titulo3={"DENIM"}
          titulo2={"NUESTRA HISTORIA"}
          texto2={"Referente del mundo jeanswear..."}
          img={chevignoncard2}
          titulo={"NUESTRO PRODUCTO"}
          texto={"Prendas cargadas de carácter..."}
        />
      </div>
      <Footer />
    </>
  );
}

export default App;