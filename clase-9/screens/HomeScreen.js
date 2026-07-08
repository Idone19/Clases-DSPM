import React, { useContext } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
} from "react-native";

import { AuthContext } from "../context/AuthContext";

export default function HomeScreen() {

  const {
    usuario,
    logout,
  } = useContext(AuthContext);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Bienvenido Tiziano
      </Text>

      <Text style={styles.texto}>
        Has iniciado sesión correctamente.
      </Text>

      <Text style={styles.email}>
        Email:
      </Text>

      <Text style={styles.dato}>
        {usuario.email}
      </Text>

      <View style={{ marginTop: 30 }}>

        <Button
          title="Cerrar Sesión"
          color="red"
          onPress={logout}
        />

      </View>

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 15,
  },

  texto: {
    fontSize: 18,
    marginBottom: 25,
  },

  email: {
    fontSize: 18,
    fontWeight: "bold",
  },

  dato: {
    fontSize: 18,
    color: "blue",
    marginTop: 5,
  },

});