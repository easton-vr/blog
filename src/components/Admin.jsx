import { useState, useEffect } from "react"
import "../styles/General.css"
import FormAgregarProducto from "./formAgregarProducto"
const Admin = () => {
    const [productos, setProductos] = useState([])
    const cargarProductos = () => {
        fetch("https://database-0u40.onrender.com/api/productosdisponibles")
            .then(response => response.json())
            .then(data => {
                setProductos(data)
            })
    }
    useEffect(() => {
        cargarProductos()
    }, [])
    const handleDelete = (cod_prod) => {
        fetch(`https://database-0u40.onrender.com/api/eliminar/${cod_prod}`, {
            method: "DELETE",
        })
            .then(response => response.json())
            .then(() => {
                cargarProductos()
            })
    }
    const handleEdit = (cod_prod) => {
        fetch(`https://database-0u40.onrender.com/api/productosdisponibles/${cod_prod}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                nombre: productos.nombre,
                descripcion: productos.descripcion,
                precio: productos.precio,
                imagen: productos.imagen,
                disponible: productos.disponible,
            }),
        })
            .then(response => response.json())
            .then(() => {
                cargarProductos()
            })
    }
    return (
        <>
            <h1>Administrador</h1>
            {productos.map((producto) => (
                <div className="prod" key={producto.cod_prod}>
                    <img src={producto.imagen} alt="" />
                    <h2>{producto.nombre}</h2>
                    <h3>{producto.descripcion}</h3>
                    <button onClick={() => handleDelete(producto.cod_prod)}>Eliminar</button>
                    <button onClick={() => handleEdit(producto.cod_prod)}>Editar</button>
                </div>
            ))}
            <FormAgregarProducto />
        </>
    )
}

export default Admin