import React, { useContext } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
} from "react-native";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const { tema } = useContext(ThemeContext);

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
        Pantalla de Login
      </Text>

      <Button
        title="Iniciar sesión"
        onPress={() => login("Idone")}
      />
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
    marginBottom: 20,
    fontWeight: "bold",
  },
});