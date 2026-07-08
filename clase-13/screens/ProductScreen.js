import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";

import useProductos from "../hooks/useProductos";

export default function ProductScreen() {

  const {

    productos,

    loading,

    agregarProducto,

    actualizarProducto,

    eliminarProducto,

  } = useProductos();

  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");

  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  function limpiarFormulario() {

    setTitulo("");
    setPrecio("");

    setEditando(false);
    setIdEditar(null);

  }

  async function guardarProducto() {

    if (
      titulo.trim() === "" ||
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
        "El precio debe ser numérico."
      );

      return;

    }

    const producto = {

      title: titulo,
      price: Number(precio),
      description: "Producto creado desde la app",
      category: "general",

    };

    if (editando) {

      await actualizarProducto(
        idEditar,
        producto
      );

      Alert.alert(
        "Producto actualizado."
      );

    } else {

      await agregarProducto(
        producto
      );

      Alert.alert(
        "Producto agregado."
      );

    }

    limpiarFormulario();

  }

  function editar(item) {

    setTitulo(item.title);

    setPrecio(item.price.toString());

    setIdEditar(item.id);

    setEditando(true);

  }

  function confirmarEliminar(id) {

    Alert.alert(

      "Eliminar",

      "¿Desea eliminar este producto?",

      [

        {
          text: "Cancelar",
          style: "cancel",
        },

        {
          text: "Eliminar",

          style: "destructive",

          onPress: () =>
            eliminarProducto(id),

        },

      ]

    );

  }

  function renderItem({ item }) {

    return (

      <View style={styles.card}>

        <Text style={styles.nombre}>
          {item.title}
        </Text>

        <Text>
          ${item.price}
        </Text>

        <View style={styles.botones}>

          <Button
            title="Editar"
            onPress={() => editar(item)}
          />

          <Button
            title="Eliminar"
            color="red"
            onPress={() =>
              confirmarEliminar(item.id)
            }
          />

        </View>

      </View>

    );

  }
    if (loading) {

    return (

      <View style={styles.loader}>

        <ActivityIndicator
          size="large"
          color="blue"
        />

        <Text>
          Cargando productos...
        </Text>

      </View>

    );

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        App Productos API
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre del producto"
        value={titulo}
        onChangeText={setTitulo}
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
          editando
            ? "Actualizar Producto"
            : "Agregar Producto"
        }
        onPress={guardarProducto}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

    </View>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,
    padding: 20,
    backgroundColor: "#fff",

  },

  loader: {

    flex: 1,
    justifyContent: "center",
    alignItems: "center",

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