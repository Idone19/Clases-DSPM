import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>⚙ Configuración</Text>

      <Text style={styles.texto}>
        Opciones de configuración.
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
  },
});