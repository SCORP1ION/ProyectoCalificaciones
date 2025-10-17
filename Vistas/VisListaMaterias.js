import { StyleSheet, Text, View, ScrollView, Button, Alert, } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect } from '@react-navigation/native'
import { Avatar, ListItem } from 'react-native-elements';

const VisListaMaterias = (props) => {

 // Cuando hay cambios los actualizara para mostrarlos al usuario
  useFocusEffect(
    useCallback(() =>{
      consultasMaterias();
    }, [])
  );

  const [materias, setMateria] = useState([])

  const consultasMaterias = async () =>{
    try {
      const rsMaterias = [];
      // Toma los datos de Firebase y los mustra al usuario
      await conexion.collection('tblMaterias').get().then((querySnapshot) => {
        querySnapshot.forEach((doc)=>{
          const{
            matClave, 
            matCarrera,
            matCreditos,
            matDescripcion,
            matPlan
          } = doc.data();
          rsMaterias.push({ 
            id: doc.id, 
            matClave,
            matCarrera, 
            matCreditos, 
            matDescripcion,
            matPlan
          });
        })
        setMateria(rsMaterias);
      })
    } catch (error) {
      Alert.alert('Error en', error.message)
    }
  }

  useEffect(()=> {
    consultasMaterias();
  }, [])

  return (
    <ScrollView>
      <Button
        title='Añadir Materias'
        onPress={() => props.navigation.navigate("ViAltaMateria")}
      />
      {
        materias.map((materias) =>{
          return( 
            <ListItem key={materias.id}
              bottomDivider 
              onPress={() => props.navigation.navigate('ViEditarMaterias', {
                matId: materias.id,
                parClave: materias.matClave,
                parCarrera: materias.matCarrera,
                parCreditos: materias.matCreditos,
                parDescripcion: materias.matDescripcion, 
                parPlan: materias.matPlan
              }
            )}
            >

              <ListItem.Chevron/>
              <Avatar
                rounded title='Materia'
                size='large'
                source={{uri: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}}
              />
              <ListItem.Content>
                <ListItem.Title>{materias.matClave}</ListItem.Title>
                <ListItem.Title>{materias.matDescripcion}</ListItem.Title>
                <ListItem.Title>{materias.matCarrera}</ListItem.Title>

              </ListItem.Content>
            </ListItem>
          )
        })
      }
    </ScrollView>
  )
}
export default VisListaMaterias

const styles = StyleSheet.create({})