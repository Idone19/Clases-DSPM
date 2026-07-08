import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaDetalle({ route, navigation }) {

  const { datos } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Pantalla de Detalle
      </Text>

      <Text style={styles.texto}>
        Usuario: {datos.nombre}
      </Text>

      <View style={{ marginTop:20 }}>
        <Button
          title="Ir a Acerca De"
          onPress={() => navigation.navigate("AcercaDe")}
        />
      </View>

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
  },

  texto:{
    fontSize:20
  }
});