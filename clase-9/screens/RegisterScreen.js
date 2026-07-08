import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";

import { AuthContext } from "../context/AuthContext";

export default function RegisterScreen() {

  const {
    registrar,
    setMostrarRegistro,
  } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function validarRegistro() {

    if (email.trim() === "") {
      alert("Ingrese un email.");
      return;
    }

    const formatoEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
      alert("El formato del email es incorrecto.");
      return;
    }

    if (password.trim() === "") {
      alert("Ingrese una contraseña.");
      return;
    }

    registrar(email, password);

  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Registro
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button
        title="Registrarse"
        onPress={validarRegistro}
      />

      <View style={{ marginTop: 20 }}>

        <Button
          title="Volver al Login"
          color="gray"
          onPress={() => setMostrarRegistro(false)}
        />

      </View>

    </View>
  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },

});