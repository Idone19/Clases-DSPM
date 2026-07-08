import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Button,
  Alert,
  StyleSheet,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProductScreen() {

  const [productos, setProductos] = useState([]);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");

  const [modoEditar, setModoEditar] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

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

    setProductos(lista);

    await AsyncStorage.setItem(
      "productos",
      JSON.stringify(lista)
    );

  }

  function limpiarFormulario() {

    setNombre("");
    setDescripcion("");
    setPrecio("");

    setModoEditar(false);
    setIdEditar(null);

  }

  async function guardarProducto() {

    if (
      nombre.trim() === "" ||
      descripcion.trim() === "" ||
      precio.trim() === ""
    ) {

      Alert.alert(
        "Error",
        "Complete todos los campos."
      );

      return;

    }

    if (isNaN(precio)) {

      Alert.alert(
        "Error",
        "Ingrese un precio válido."
      );

      return;

    }

    if (modoEditar) {

      const listaNueva = productos.map((item) =>

        item.id === idEditar

          ? {
              ...item,
              nombre,
              descripcion,
              precio,
            }

          : item

      );

      await guardarProductos(listaNueva);

      Alert.alert(
        "Producto actualizado."
      );

    } else {

      const nuevoProducto = {

        id: Date.now(),

        nombre,
        descripcion,
        precio,

      };

      const listaNueva = [
        ...productos,
        nuevoProducto,
      ];

      await guardarProductos(listaNueva);

      Alert.alert(
        "Producto agregado."
      );

    }

    limpiarFormulario();

  }

  function editarProducto(producto) {

    setNombre(producto.nombre);
    setDescripcion(producto.descripcion);
    setPrecio(producto.precio);

    setModoEditar(true);

    setIdEditar(producto.id);

  }
    async function eliminarProducto(id) {

    try {

      const listaNueva = productos.filter(
        (item) => item.id !== id
      );

      await guardarProductos(listaNueva);

      Alert.alert(
        "Éxito",
        "Producto eliminado correctamente."
      );

    } catch (error) {

      console.log(error);

    }

  }

  function confirmarEliminar(id) {

    Alert.alert(
      "Eliminar producto",
      "¿Está seguro que desea eliminar este producto?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => eliminarProducto(id),
        },
      ]
    );

  }

  function renderItem({ item }) {

    return (

      <View style={styles.card}>

        <Text style={styles.nombre}>
          {item.nombre}
        </Text>

        <Text>
          {item.descripcion}
        </Text>

        <Text>
          Precio: ${item.precio}
        </Text>

        <View style={styles.botones}>

          <Button
            title="Editar"
            onPress={() => editarProducto(item)}
          />

          <Button
            title="Eliminar"
            color="red"
            onPress={() => confirmarEliminar(item.id)}
          />

        </View>

      </View>

    );

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        CRUD Productos
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <TextInput
        style={styles.input}
        placeholder="Precio"
        keyboardType="numeric"
        value={precio}
        onChangeText={setPrecio}
      />

      <Button
        title={
          modoEditar
            ? "Actualizar Producto"
            : "Guardar Producto"
        }
        onPress={guardarProducto}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text
            style={{
              textAlign: "center",
              marginTop: 20,
            }}
          >
            No hay productos cargados.
          </Text>
        }
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },

  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#f5f5f5",
  },

  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

});