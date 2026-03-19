function Info({ texto, img, className, titulo, texto2, titulo2, texto3, titulo3 }) {
    return (
        <div className="container-fluid py-4">
            <div className="row align-items-center">
                <div className="col-12 col-md-5 mb-3 mb-md-0 text-center">
                    <img 
                        src={img} 
                        alt="" 
                        className="img-fluid"
                        style={{ maxHeight: '600px', objectFit: 'cover', width: '100%' }}
                    />
                </div>
                <div className="col-12 col-md-7 px-4 text-center">
                    {titulo && <h1 className="mt-3 fw-bold">{titulo}</h1>}
                    {texto && <p className="mt-3 fs-6 mx-auto" style={{ maxWidth: '600px' }}>{texto}</p>}

                    {titulo2 && <h1 className="mt-4 fw-bold">{titulo2}</h1>}
                    {texto2 && <p className="mt-3 fs-6 mx-auto" style={{ maxWidth: '600px' }}>{texto2}</p>}

                    {titulo3 && <h1 className="mt-4 fw-bold">{titulo3}</h1>}
                    {texto3 && <p className="mt-3 fs-6 mx-auto" style={{ maxWidth: '600px' }}>{texto3}</p>}
                </div>

            </div>
        </div>
    )
}

export default Info