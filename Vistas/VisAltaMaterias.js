import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'
import React, { useState, useCallback, useEffect } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';

const VisAltaMaterias = (props) => {

  // Creamos nuestras constantes de los campos 
  const [materia, setMateria] = useState({
    matClave: '',
    matDescripcion: '',
    matPlan: '',
    matCreditos: '',
  })

  // Labels para seleccionar carreras
  const materiasDisponiles = [
    { label: 'Ingenieria en Sistemas', value: '1' },
    { label: 'Ingenieria en Electromecanica', value: '2' },
    { label: 'Ingenieria en Gestion', value: '3' },
    { label: 'Turismo', value: '4' },
    { label: 'Arquitectura', value: '5' },
    { label: 'Gastronimia', value: '6' },
  ]

  // Los datos almacenados en materia se lo pasamos a setMateria
  const ActualizarMateria = (campo, valor) => {
    setMateria({ ...materia, [campo]: valor })
  }

  const [carrera, setCarrera] = useState({
    matCarrera: 'Selecciona la carrera...'
  })

  const seleccionarCarrera = (campo, valor) => {
    setCarrera({ ...carrera, [campo]: valor })
  }

  const agregarMateria = async () => {
    if (materia.matClave === '' || materia.matDescripcion === '' || materia.matPlan === '' || materia.matCreditos === '' || carrera.matCarrera === '') {
      Alert.alert('Error', 'favor de llenar todos los campos')
    } else {
      try {
        await conexion
          .collection("tblMaterias")
          .add({
            matClave: materia.matClave,
            matDescripcion: materia.matDescripcion,
            matPlan: materia.matPlan,
            matCreditos: materia.matCreditos,
            matCarrera: carrera.matCarrera
          })
        Alert.alert('Exito', 'Materia registrada')
        props.navigation.navigate('VisMaterias')
      } catch (error) {
        Alert.alert('Hubo error en', error.message)
      }
    }
  }
  
  return (
    <ScrollView>
      <View style={styles.contenedor}>
        <Text style={styles.titulo}>Formulario para materias</Text>
        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Clave de la materia</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escriba la clave de la materia'
            onChangeText={(valor) => ActualizarMateria('matClave', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Descripcion de la materia</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Describa la materia'
            onChangeText={(valor) => ActualizarMateria('matDescripcion', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Plan de la materia</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escriba el plan de la materia'
            onChangeText={(valor) => ActualizarMateria('matPlan', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Creditos de la materia</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escriba los creditos de la materia'
            onChangeText={(valor) => ActualizarMateria('matCreditos', valor)}
          />
        </View>

        <View style={{ width: '90%', marginTop: 15 }}>
          <View style={{ width: '100%' }}>
            <Dropdown
              style={styles.dropdown}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={materiasDisponiles}
              search
              maxHeight={400}
              labelField="label"
              valueField="value"
              placeholder={carrera.matCarrera}
              searchPlaceholder="Search..."
              onChange={(item) => seleccionarCarrera('matCarrera', item.label)}
              renderLeftIcon={() => (
                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
              )}
            />
          </View>
        </View>

        <View style={{ width: '90%', margin: 15 }}>
          <TouchableOpacity
            onPress={() => agregarMateria()}
            style={{ backgroundColor: '#2489f1', borderRadius: 20, height: 40, justifyContent: 'center' }}>
            <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: '700' }}>Guardar</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  )
}

export default VisAltaMaterias

const styles = StyleSheet.create({

  textoEntrada: {
    fontSize: 20,
    backgroundColor: '#d5dbdb',
    textAlign: 'center',
    borderRadius: 20
  },

  texto: {
    fontSize: 25,
    color: 'white',
    backgroundColor: '#61c4e9',
    borderRadius: 20,
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold'
  },

  contenedor: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  titulo: {
    marginTop: 15,
    fontWeight: '900',
    fontSize: 20,
  },

  dropdown: {
    backgroundColor: '#61c4e9',
    margin: 10,
    height: 60,
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
  },

})
