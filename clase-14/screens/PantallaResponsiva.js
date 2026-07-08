import React from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  StyleSheet,
  useColorScheme,
} from "react-native";

export default function PantallaResponsiva() {

  const { width } = Dimensions.get("window");

  const pantallaPequena = width < 400;

  const tema = useColorScheme();

  const oscuro = tema === "dark";

  return (

    <KeyboardAvoidingView

      style={[
        styles.container,
        oscuro ? styles.dark : styles.light,
      ]}

      behavior={
        Platform.OS === "ios"
          ? "padding"
          : "height"
      }

    >

      <ScrollView>

        <Text
          style={[
            styles.titulo,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",

              fontSize:
                Platform.OS === "android"
                  ? 24
                  : 26,
            },
          ]}
        >

          Pantalla Responsiva

        </Text>

        <Text
          style={[
            styles.texto,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",
            },
          ]}
        >

          {pantallaPequena

            ? "Pantalla Pequeña"

            : "Pantalla Grande"}

        </Text>

        <TextInput
          style={[
            styles.input,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",

              borderColor: oscuro
                ? "#FFFFFF"
                : "#000000",
            },
          ]}
          placeholder="Nombre"
          placeholderTextColor={
            oscuro ? "#BBBBBB" : "#777777"
          }
        />

        <TextInput
          style={[
            styles.input,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",

              borderColor: oscuro
                ? "#FFFFFF"
                : "#000000",
            },
          ]}
          placeholder="Apellido"
          placeholderTextColor={
            oscuro ? "#BBBBBB" : "#777777"
          }
        />

        <TextInput
          style={[
            styles.input,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",

              borderColor: oscuro
                ? "#FFFFFF"
                : "#000000",
            },
          ]}
          placeholder="Correo Electrónico"
          keyboardType="email-address"
          placeholderTextColor={
            oscuro ? "#BBBBBB" : "#777777"
          }
        />

        <TextInput
          style={[
            styles.input,

            {
              color: oscuro
                ? "#FFFFFF"
                : "#000000",

              borderColor: oscuro
                ? "#FFFFFF"
                : "#000000",
            },
          ]}
          placeholder="Contraseña"
          secureTextEntry
          placeholderTextColor={
            oscuro ? "#BBBBBB" : "#777777"
          }
        />

        <Button
          title="Guardar"
          onPress={() => alert("Formulario enviado")}
        />
              </ScrollView>

    </KeyboardAvoidingView>

  );

}

const styles = StyleSheet.create({

  container: {

    flex: 1,
    padding: 20,

  },

  light: {

    backgroundColor: "#FFFFFF",

  },

  dark: {

    backgroundColor: "#121212",

  },

  titulo: {

    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,

  },

  texto: {

    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,

  },

  input: {

    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,

  },

});