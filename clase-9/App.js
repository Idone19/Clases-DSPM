import React from "react";
import { View, Text } from "react-native";
import { AuthProvider } from "./context/AuthContext";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import HomeScreen from "./screens/HomeScreen";
import { AuthContext } from "./context/AuthContext";

function Principal() {
  const {
    usuario,
    cargando,
    mostrarRegistro,
  } = React.useContext(AuthContext);

  if (cargando) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Cargando sesión...</Text>
      </View>
    );
  }

  if (usuario) {
    return <HomeScreen />;
  }

  return mostrarRegistro ? (
    <RegisterScreen />
  ) : (
    <LoginScreen />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Principal />
    </AuthProvider>
  );
}