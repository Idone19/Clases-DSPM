import React from "react";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import { AuthContext } from "./context/AuthContext";

function AppPrincipal() {
  const { usuario } = React.useContext(AuthContext);

  return usuario ? <HomeScreen /> : <LoginScreen />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppPrincipal />
      </AuthProvider>
    </ThemeProvider>
  );
}