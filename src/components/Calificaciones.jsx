import { useState, useEffect } from "react"
import Card from "./cards"
import "../styles/General.css"
import fish from "../assets/fish.gif"

const Calificaciones = () => {
    const [productos, setProductos] = useState([])
    const cargarProductos = () => {
        fetch('https://database-0u40.onrender.com/api/productosdisponibles')
            .then(response => response.json())
            .then(data => {
                setProductos(data)
            })
    }
    useEffect(() => {
        cargarProductos()
    }, [])
    return (
        <div className="contenedor">
            {productos.map(prod => (
                <div key={prod.cod_prod}>
                    <img className="fish" src={fish} alt="pez" />
                    <img className="fish-derecha" src={fish} alt="pez" />
                    <Card key={prod.cod_prod} prod={prod} />
                    <img className="fish" src={fish} alt="pez" />
                </div>
            ))}
        </div>
    )
}

export default Calificaciones