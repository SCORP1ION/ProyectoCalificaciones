import { StyleSheet, Text, View, ScrollView, Button } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Avatar, ListItem } from 'react-native-elements'
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

const VisListaAlumnos = (props) => {
 
  useFocusEffect(
    useCallback(() => {
      ConsultaAlumnos();
   }, [])
  ); 

  const [alumnos, setAlumnos]=useState([])

  const ConsultaAlumnos = async()=>{
    try{
      const rsAlumnos = [];
      await conexion.collection('tblAlumnos').get().then((querySnapshot) => {
        querySnapshot.forEach((doc)=>{
          const{
            aluNC,
            aluNombre,
            aluCorreo, 
            aluTelefono,
            aluSexo,
            aluCarrera,
            aluFNac,
          }=doc.data();
          rsAlumnos.push({
            id: doc.id,
            aluNC,
            aluNombre,
            aluCorreo, 
            aluTelefono,
            aluSexo,
            aluCarrera,
            aluFNac,
          });
        })
        setAlumnos(rsAlumnos);
      })
    }catch(err){
      alert(err.message)
    }
  }
  useEffect(()=>{
    ConsultaAlumnos();
  }, [])

  const cloudName = 'dfo7xkwo9';

  return (
    <ScrollView>
      <Button
        title='Añadir alumnos'
        onPress={()=> props.navigation.navigate("VIAltaAlumnos")}
      />
      {
        alumnos.map((alumnos)=>{
          return(
            <ListItem key={alumnos.id}
              bottonDivider
              onPress={() => props.navigation.navigate('ViEditarAlumnos', { 
                parId:alumnos.id,
                parNombre:alumnos.aluNombre,
                sexoActual:alumnos.aluSexo,
                parCarrera:alumnos.aluCarrera,
                parFecha: alumnos.aluFNac,
                parAluNC: alumnos.aluNC 
              }
            )} 
            >
              <ListItem.Chevron/>

              <Avatar
                rounded title='Alumno'
                size='large'
                source={{ uri: `https://res.cloudinary.com/${cloudName}/image/upload/alumnos/${alumnos.aluNC}.jpg`}}
              />

              <ListItem.Content>
                <ListItem.Title>{alumnos.aluNC}</ListItem.Title>
                <ListItem.Subtitle>{alumnos.aluNombre}</ListItem.Subtitle>
                <Text>{alumnos.aluCorreo}</Text>
              </ListItem.Content>

            </ListItem>
          )
        })
      }
    </ScrollView>
  )
}

export default VisListaAlumnos

const styles = StyleSheet.create({})