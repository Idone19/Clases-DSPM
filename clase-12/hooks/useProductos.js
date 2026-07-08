import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useProductos() {

  const [productos, setProductos] = useState([]);

  useEffect(() => {
    cargarProductos();
  }, []);

  async function cargarProductos() {

    try {

      const datos = await AsyncStorage.getItem("productos");

      if (datos != null) {

        setProductos(JSON.parse(datos));

      }

    } catch (error) {

      console.log(error);

    }

  }

  async function guardarProductos(lista) {

    try {

      setProductos(lista);

      await AsyncStorage.setItem(
        "productos",
        JSON.stringify(lista)
      );

    } catch (error) {

      console.log(error);

    }

  }

  function agregarProducto(producto) {

    const lista = [...productos, producto];

    guardarProductos(lista);

  }

  function actualizarProducto(productoActualizado) {

    const lista = productos.map((item) =>

      item.id === productoActualizado.id
        ? productoActualizado
        : item

    );

    guardarProductos(lista);

  }

  function eliminarProducto(id) {

    const lista = productos.filter(
      (item) => item.id !== id
    );

    guardarProductos(lista);

  }

  return {

    productos,

    agregarProducto,

    actualizarProducto,

    eliminarProducto,

  };

}