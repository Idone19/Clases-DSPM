import React, {
  createContext,
  useState,
  useEffect,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [mostrarRegistro, setMostrarRegistro] = useState(false);

  useEffect(() => {
    recuperarSesion();
  }, []);

  async function recuperarSesion() {

    try {

      const datos = await AsyncStorage.getItem("sesion");

      if (datos != null) {

        setUsuario(JSON.parse(datos));

      }

    } catch (error) {

      console.log(error);

    }

    setCargando(false);

  }

  async function registrar(email, password) {

    const nuevoUsuario = {
      nombre: "Tiziano",
      email: email,
      password: password,
    };

    await AsyncStorage.setItem(
      "usuarioRegistrado",
      JSON.stringify(nuevoUsuario)
    );

    await AsyncStorage.setItem(
      "sesion",
      JSON.stringify(nuevoUsuario)
    );

    setUsuario(nuevoUsuario);

  }

  async function login(email, password) {

    const datos = await AsyncStorage.getItem(
      "usuarioRegistrado"
    );

    if (datos == null) {

      alert("No existe ningún usuario registrado.");

      return;

    }

    const usuarioGuardado = JSON.parse(datos);

    if (
      usuarioGuardado.email === email &&
      usuarioGuardado.password === password
    ) {

      await AsyncStorage.setItem(
        "sesion",
        JSON.stringify(usuarioGuardado)
      );

      setUsuario(usuarioGuardado);

    } else {

      alert("Email o contraseña incorrectos.");

    }

  }

  async function logout() {

    await AsyncStorage.removeItem("sesion");

    setUsuario(null);

  }

  return (

    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        mostrarRegistro,
        setMostrarRegistro,
        registrar,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>

  );

}