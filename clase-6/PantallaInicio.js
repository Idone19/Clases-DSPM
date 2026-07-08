import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaInicio({ navigation }) {

  const usuario = {
    nombre: "Tiziano Idone"
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Bienvenido a la aplicación
      </Text>

      <Button
        title="Ir a Detalle"
        onPress={() =>
          navigation.navigate("Detalle", { datos: usuario })
        }
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },

  titulo:{
    fontSize:24,
    marginBottom:20
  }
});