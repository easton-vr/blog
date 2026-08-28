import { useEffect, useState } from "react"

const formAgregarProducto = () => {
    const [producto, setProducto] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        imagen: "",
        disponible: "",
        categoria: 1,
        //solo es una paguina para mostrar productos, no para comprar por lo que no es importante el stock o categoria pero son campos not null en la base de datos
        stock: "0"
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProducto({
            ...producto,
            [name]: value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Damos formato correcto a los datos antes de enviarlos
        const datosParaEnviar = {
            ...producto,
            precio: Number(producto.precio), // Convertimos a número
            disponible: producto.disponible === '1' // Convertimos a booleano si tu API lo requiere
        };

        try {
            const respuesta = await fetch("https://database-0u40.onrender.com/api/agregar", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datosParaEnviar)
            });

            if (!respuesta.ok) {
                throw new Error("Error al guardar el producto");
            }

            const resultado = await respuesta.json();
            console.log("Producto guardado:", resultado);

            // Limpiamos el formulario reiniciando el estado
            setProducto({ nombre: '', descripcion: '', precio: '', imagen: '', disponible: '1' });
            alert("Producto agregado con éxito");

        } catch (error) {
            console.error("Hubo un error:", error);
        }
    };
    return (
        <div id="miFormulario">
            <form onSubmit={handleSubmit}>
                <input type="text" name="nombre" value={producto.nombre} onChange={handleChange} placeholder="Nombre" required />
                <input type="text" name="descripcion" value={producto.descripcion} onChange={handleChange} placeholder="Descripcion" required />
                <input type="number" name="precio" value={producto.precio} onChange={handleChange} placeholder="Precio" required />
                <input type="url" name="imagen" value={producto.imagen} onChange={handleChange} placeholder="Imagen" required />
                <select name="disponible" value={producto.disponible} onChange={handleChange}>
                    <option value="1">Disponible</option>
                    <option value="0">No disponible</option>
                </select>

                <button type="submit">Agregar</button>
            </form>
        </div>
    )
}

export default formAgregarProducto