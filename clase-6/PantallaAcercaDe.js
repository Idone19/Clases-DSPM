import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PantallaAcercaDe({ navigation }) {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Tarea desarrollada para la Práctica 06
      </Text>

      <Button
        title="Volver al Inicio"
        onPress={() => navigation.navigate("Inicio")}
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
    fontSize:22,
    textAlign:'center',
    marginBottom:20
  }
});