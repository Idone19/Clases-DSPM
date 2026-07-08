import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ℹ Acerca de</Text>

      <Text style={styles.texto}>
        Aplicación desarrollada para la Práctica 07 de React Native.
      </Text>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },

  texto: {
    fontSize: 18,
    textAlign: "center",
  },
});