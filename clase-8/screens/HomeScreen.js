import React, { useContext } from "react";
import {
  View,
 Text,
  Button,
  StyleSheet,
} from "react-native";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function HomeScreen() {
  const { usuario, logout } = useContext(AuthContext);

  const { tema, alternarTema } =
    useContext(ThemeContext);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor:
            tema === "claro" ? "#ffffff" : "#333333",
        },
      ]}
    >
      <Text
        style={[
          styles.titulo,
          {
            color:
              tema === "claro" ? "#000000" : "#ffffff",
          },
        ]}
      >
        Bienvenido {usuario.nombre}
      </Text>

      <Text
        style={[
          styles.texto,
          {
            color:
              tema === "claro" ? "#000000" : "#ffffff",
          },
        ]}
      >
        Tema actual: {tema}
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Cambiar Tema"
          onPress={alternarTema}
        />
      </View>

      <View style={{ marginTop: 20 }}>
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
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  texto: {
    fontSize: 20,
  },
});