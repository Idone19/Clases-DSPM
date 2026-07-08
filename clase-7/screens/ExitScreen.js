import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ExitScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>👋 Salir</Text>

      <Text style={styles.texto}>
        Gracias por utilizar la aplicación.
      </Text>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },

  texto: {
    fontSize: 18,
    textAlign: "center",
  },
});