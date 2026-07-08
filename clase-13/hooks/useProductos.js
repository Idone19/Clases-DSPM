import { useState, useEffect } from "react";

const URL = "https://fakestoreapi.com/products";

export default function useProductos() {

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    obtenerProductos();
  }, []);

  async function obtenerProductos() {

    try {

      setLoading(true);

      const respuesta = await fetch(URL);

      const datos = await respuesta.json();

      setProductos(datos);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  }

  async function agregarProducto(producto) {

    try {

      const respuesta = await fetch(URL, {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(producto),

      });

      const nuevo = await respuesta.json();

      setProductos([...productos, nuevo]);

    } catch (error) {

      console.log(error);

    }

  }

  async function actualizarProducto(id, producto) {

    try {

      await fetch(`${URL}/${id}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(producto),

      });

      const lista = productos.map((item) =>

        item.id === id

          ? { ...item, ...producto }

          : item

      );

      setProductos(lista);

    } catch (error) {

      console.log(error);

    }

  }

  async function eliminarProducto(id) {

    try {

      await fetch(`${URL}/${id}`, {

        method: "DELETE",

      });

      const lista = productos.filter(

        (item) => item.id !== id

      );

      setProductos(lista);

    } catch (error) {

      console.log(error);

    }

  }

  return {

    productos,

    loading,

    agregarProducto,

    actualizarProducto,

    eliminarProducto,

  };

}