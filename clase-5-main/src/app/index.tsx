import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';

interface Usuario {
  id: number;
  name: string;
  email: string;
}

export default function App() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
      const datos: Usuario[] = await respuesta.json();
      setUsuarios(datos);
    } catch (err) {
      setError('Error al conectar con la API');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  if (cargando) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.cargandoTexto}>Cargando usuarios...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Usuarios</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nombre}>{item.name}</Text>
            <Text style={styles.email}>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F6F8FA', // fondo suave
    marginTop: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F6F8FA',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333', // texto más suave que negro puro
  },
  cargandoTexto: {
    marginTop: 10,
    color: '#666',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFFFFF', // blanco para resaltar la tarjeta
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // sombra en Android
  },
  nombre: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4A90E2', // azul agradable
  },
  email: {
    fontSize: 14,
    color: '#666', // gris suave
    marginTop: 4,
  },
  error: {
    color: '#D9534F', // rojo más suave
    textAlign: 'center',
    marginBottom: 10,
  },
});