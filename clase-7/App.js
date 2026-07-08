import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "./screens/LoginScreen";
import DrawerNavigator from "./navigation/DrawerNavigator";

export default function App() {
  const [autenticado, setAutenticado] = useState(false);

  return (
    <NavigationContainer>
      {autenticado ? (
        <DrawerNavigator />
      ) : (
        <LoginScreen
          onLogin={() => setAutenticado(true)}
        />
      )}
    </NavigationContainer>
  );
}