function Footer() {
    return (
        <footer style={{backgroundColor:'grey'}} className="mt-5 py-5 text-white">
            <div className="container">
                <div className="row g-4">
                    <div className="col-12 col-sm-6 col-lg-3">
                        <h5 className="fw-bold mb-3">Sobre Nosotros</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Historia de la marca</li>
                            <li className="mb-2">Encuentra tu tienda</li>
                            <li className="mb-2">Mapa del sitio</li>
                            <li className="mb-2">Próximos eventos</li>
                            <li className="mb-2">Outlet</li>
                        </ul>
                    </div>

                    {/* Información */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <h5 className="fw-bold mb-3">Información</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Términos y condiciones</li>
                            <li className="mb-2">Términos y condiciones de promociones</li>
                            <li className="mb-2">Política de Cookies</li>
                            <li className="mb-2">Política de Cambios y Devoluciones</li>
                            <li className="mb-2">Trabaja con nosotros</li>
                            <li className="mb-2">¿Quieres ser distribuidor Chevignon?</li>
                            <li className="mb-2">Tratamiento de datos personales</li>
                        </ul>
                    </div>

                    {/* Cambios y devoluciones */}
                    <div className="col-12 col-sm-6 col-lg-3">
                        <h5 className="fw-bold mb-3">Cambios y devoluciones</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">Gestiona tu cambio o devolución</li>
                            <li className="mb-2">PQR y Otras solicitudes</li>
                            <li className="mb-2">Estado de mi PQR</li>
                        </ul>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3">
                        <h5 className="fw-bold mb-3">Servicio al Cliente</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="" className="text-white text-decoration-none">WhatsApp</a>
                            </li>
                            <li className="mb-2">
                                <a href="" className="text-white text-decoration-none">Módulo de Autogestión</a>
                            </li>
                            <li className="mb-2">Línea nacional: 01 8000 189002</li>
                        </ul>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer