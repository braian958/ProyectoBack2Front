import '../styles/Card.css'

function Card({ img, texto }) {
    return (
        <div className="col-12 col-sm-6 col-lg-4" id='Id-Card'>
            <img  src={img} className="w-100 h-100 object-fit-cover" alt="" id='Img-Card' />
            <div className="card-body" id='card-body'>
                <h2 className="card-title" id='card-title'>{texto}</h2>
            </div>
        </div>
    )
}

export default Card
