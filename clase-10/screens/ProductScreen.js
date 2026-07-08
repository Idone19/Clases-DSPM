import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

export default function ProductScreen() {

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [imagen, setImagen] = useState(null);

  async function seleccionarImagen() {

    const permiso =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert(
        "Permiso denegado",
        "Debe permitir acceder a la galería."
      );
      return;
    }

    const resultado =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

    if (!resultado.canceled) {
      setImagen(resultado.assets[0].uri);
    }

  }

  async function tomarFoto() {

    const permiso =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permiso.granted) {
      Alert.alert(
        "Permiso denegado",
        "Debe permitir acceder a la cámara."
      );
      return;
    }

    const resultado =
      await ImagePicker.launchCameraAsync({
        quality: 1,
      });

    if (!resultado.canceled) {
      setImagen(resultado.assets[0].uri);
    }

  }

  async function guardarProducto() {

    if (
      nombre.trim() === "" ||
      descripcion.trim() === "" ||
      precio.trim() === "" ||
      categoria.trim() === ""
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
        "El precio debe ser un número."
      );

      return;

    }

    const nuevoProducto = {

      nombre,
      descripcion,
      precio,
      categoria,
      imagen,

    };

    try {

      const datos =
        await AsyncStorage.getItem("productos");

      let productos = [];

      if (datos != null) {

        productos = JSON.parse(datos);

      }

      productos.push(nuevoProducto);

      await AsyncStorage.setItem(
        "productos",
        JSON.stringify(productos)
      );

      Alert.alert(
        "Éxito",
        "Producto guardado correctamente."
      );

      setNombre("");
      setDescripcion("");
      setPrecio("");
      setCategoria("");
      setImagen(null);

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <ScrollView style={styles.container}>

      <Text style={styles.titulo}>
        App Productos
      </Text>

      <Text>Nombre</Text>

      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del producto"
      />

      <Text>Descripción</Text>

      <TextInput
        style={[styles.input, { height: 90 }]}
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
        placeholder="Descripción"
      />

      <Text>Precio</Text>

      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        placeholder="Precio"
      />

      <Text>Categoría</Text>

      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
        placeholder="Categoría"
      />

      <View style={{ marginTop: 10 }}>

        <Button
          title="Seleccionar Imagen"
          onPress={seleccionarImagen}
        />

      </View>

      <View style={{ marginTop: 10 }}>

        <Button
          title="Tomar Foto"
          onPress={tomarFoto}
        />

      </View>

      {
        imagen &&

        <Image
          source={{ uri: imagen }}
          style={styles.imagen}
        />

      }

      <View style={{ marginTop: 20 }}>

        <Button
          title="Guardar Producto"
          onPress={guardarProducto}
        />

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,
    padding: 20,

  },

  titulo: {

    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,

  },

  input: {

    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,

  },

  imagen: {

    width: 220,
    height: 220,
    alignSelf: "center",
    marginTop: 20,
    borderRadius: 10,

  },

});