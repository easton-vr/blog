import "../styles/General.css"

const Card = ({ prod }) => {

    return (
        <div className="cards-container">
            <img src={prod.imagen} alt="asda" />
            <h2>{prod.nombre}</h2>
            <h3>{prod.descripcion}</h3>
        </div>
    )
}

export default Card
