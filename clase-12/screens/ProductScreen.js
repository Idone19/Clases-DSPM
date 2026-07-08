import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

import useProductos from "../hooks/useProductos";

export default function ProductScreen() {

  const {
    productos,
    agregarProducto,
    actualizarProducto,
    eliminarProducto,
  } = useProductos();

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");

  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  function limpiarFormulario() {

    setNombre("");
    setDescripcion("");
    setPrecio("");

    setEditando(false);
    setIdEditar(null);

  }

  function guardar() {

    if (
      nombre.trim() === "" ||
      descripcion.trim() === "" ||
      precio.trim() === ""
    ) {

      Alert.alert(
        "Error",
        "Todos los campos son obligatorios."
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

    if (editando) {

      actualizarProducto({

        id: idEditar,

        nombre,
        descripcion,
        precio,

      });

      Alert.alert(
        "Producto actualizado."
      );

    } else {

      agregarProducto({

        id: Date.now(),

        nombre,
        descripcion,
        precio,

      });

      Alert.alert(
        "Producto agregado."
      );

    }

    limpiarFormulario();

  }

  function editar(item) {

    setNombre(item.nombre);

    setDescripcion(item.descripcion);

    setPrecio(item.precio);

    setEditando(true);

    setIdEditar(item.id);

  }
    function confirmarEliminar(id) {

    Alert.alert(
      "Eliminar producto",
      "¿Desea eliminar este producto?",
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
            onPress={() => editar(item)}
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
        App CRUD Completo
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
          editando
            ? "Actualizar Producto"
            : "Guardar Producto"
        }
        onPress={guardar}
      />

      <FlatList
        style={{ marginTop: 20 }}
        data={productos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.vacio}>
            No hay productos registrados.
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
    borderColor: "#CCC",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    backgroundColor: "#F5F5F5",

  },

  nombre: {

    fontSize: 18,
    fontWeight: "bold",

  },

  botones: {

    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,

  },

  vacio: {

    textAlign: "center",
    marginTop: 30,
    fontSize: 16,

  },

});