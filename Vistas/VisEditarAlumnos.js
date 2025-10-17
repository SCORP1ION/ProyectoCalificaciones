import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, Alert, SafeAreaView, Button } from 'react-native'
import RadioButtonGroup, { RadioButtonItem } from 'expo-radio-button'
import { Dropdown } from 'react-native-element-dropdown'
import AntDesign from '@expo/vector-icons/AntDesign';
import React, { useState, useEffect } from 'react'
import { Divider } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import VisEditarFoto from './VisEditarFoto';

const VisEditarAlumno = (props) => {

  const [alumno, setAlumno] = useState({
    aluNC: '',
    aluNombre: '',
    aluCorreo: '',
    aluTelefono: '',
    aluCarrera: '',
    aluFNac: '',
  })

  const seleccionarSexo = (valor) => {
    setSexo(valor)
  }

  const [sexo, setSexo] = useState('Femenino');

  const actualizarTexto = (campo, valor) => {
    setAlumno({ ...alumno, [campo]: valor })
  }

  const [carrera, setCarrera] = useState({
    aluCarrera: '',
  })

  const seleccionarCarrera = (campo, valor) => {
    setCarrera({ ...carrera, [campo]: valor })
  }
  const datos = [
    { label: 'Ingenieria en Sistemas', value: '1' },
    { label: 'Ingenieria en Electromecanica', value: '2' },
    { label: 'Ingenieria en Gestion', value: '3' },
    { label: 'Turismo', value: '4' },
    { label: 'Arquitectura', value: '5' },
    { label: 'Gastronomia', value: '6' },
  ]

  useEffect(() => {
    obtenerAlumnoPorId(props.route.params.parId)
    seleccionarSexo(props.route.params.sexoActual)
    seleccionarCarrera("aluCarrera", props.route.params.parCarrera)
    setAlumno(props.route.params.parAluNC)
    setDate(new Date())
  }, [props])

  // Datepicker seleccionar fecha de nacimiento
  const [date, setDate] = useState(new Date());
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
  }

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  }

  const showDatepicker = () => {
    showMode('date');
  }

  const obtenerAlumnoPorId = async (Id) => {
    try {
      await conexion.collection('tblAlumnos').doc(Id).get().then((documentSnapshot) => {
        if (documentSnapshot.exists) {
          setAlumno({
            aluNC: documentSnapshot.data().aluNC,
            aluNombre: documentSnapshot.data().aluNombre,
            aluCorreo: documentSnapshot.data().aluCorreo,
            aluCarrera: documentSnapshot.data().aluCarrera,
            aluTelefono: documentSnapshot.data().aluTelefono,
            aluFNac: documentSnapshot.data().aluFNac
          })
        }
      })
    } catch (error) {
      alert(error.message)
    } 
  }

  const ActualizarAlumno = async (Id) => {
    try {
      await conexion.collection('tblAlumnos').doc(Id).update({
        aluNC: alumno.aluNC,
        aluNombre: alumno.aluNombre,
        aluCorreo: alumno.aluCorreo,
        aluTelefono: alumno.aluTelefono,
        aluSexo: sexo,
        aluCarrera: carrera.aluCarrera,
      })
        .then(() => {
          alert('Alumno actualizado')
          props.navigation.navigate('VisAlumnos')
        })
    } catch (err) {
      alert(err.message) 
    }
  }

  const confirmarEliminar = () => {
    Alert.alert('Eliminando alumno', '¿Esta seguro que desea eliminar al alumno?',
      [
        { text: 'Si', onPress: () => eliminarAlumno(props.route.params.parId) },
        { text: 'No', onPress: () => Alert.alert('Cancelado', 'Eliminacion cancelada') }
      ]
    )
  }

  const eliminarAlumno = async (Id) => {
    try {
      await conexion.collection('tblAlumnos').doc(Id).delete().then(() => {
        Alert.alert('Confirmado', 'Alumno eliminado')
        props.navigation.navigate('VisAlumnos')
      })
    } catch (error) {
      alert(error.message)
    }
  }
  const cloudName = 'dfo7xkwo9';
  return (
    <ScrollView>

      <View style={styles.contenedor}>
        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Numero de control</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escribe tu numero de control'
            value={alumno.aluNC}
            onChangeText={(valor) => actualizarTexto('aluNC', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Nombre Completo</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escribe tu nombre completo'
            value={alumno.aluNombre}
            onChangeText={(valor) => actualizarTexto('aluNombre', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Correo</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Correo institucional'
            value={alumno.aluCorreo}
            onChangeText={(valor) => actualizarTexto('aluCorreo', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Numero telefonico</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Numero de telefono personal'
            value={alumno.aluTelefono}
            onChangeText={(valor) => actualizarTexto('aluTelefono', valor)}
          />
        </View>

        <View>
          <Text style={styles.textoRB}>Selecciona el sexo</Text>
          <RadioButtonGroup
            selected={sexo}
            onSelected={(valor) => seleccionarSexo(valor)}
            radioBackground="blue"
          >
            <RadioButtonItem value="Femenino"
              label={<Text style={styles.RB}>Femenino</Text>}
            />
            <RadioButtonItem value="Masculino"
              label={<Text style={styles.RB}>Masculino</Text>}
            />
          </RadioButtonGroup>
        </View>

        <View style={{ width: '90%', marginTop: 15 }}>
          <View style={{ width: '100%' }}>
            <Dropdown
              style={styles.dropdown}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={datos}
              search
              maxHeight={400}
              labelField="label"
              valueField="value"
              placeholder={carrera.aluCarrera}
              searchPlaceholder="Search..."
              onChange={(item) => seleccionarCarrera('aluCarrera', item.label)}
              renderLeftIcon={() => (
                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
              )}
            />
          </View>
        </View>

        <SafeAreaView>
          <View >
            <Button onPress={showDatepicker} title="Fecha de nacimiento..." />
          </View>
          <Text style={styles.fecha}>Fecha: {props.route.params.parFecha}</Text>
          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode={mode}
              is24Hour={true}
              onChange={onChange}
            />
          )}
        </SafeAreaView>

        <View style={{width: 400, height: 350, alignSelf:'center', alignItems: 'center'}}>
              {
                <VisEditarFoto nc={alumno.aluNC}/>
              }
          </View>
 
        <View style={{ width: '90%', marginTop: 15 }}>
          <TouchableOpacity
            onPress={() => ActualizarAlumno(props.route.params.parId)}
            style={{ backgroundColor: '#2489f1', borderRadius: 20, height: 40, justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', height: 30, fontWeight: '600' }}>Actulizar alumnos</Text>

          </TouchableOpacity>
        </View>

        <Divider style={{ borderBottomWidth: 2, borderBottomColor: '#AAB1AA' }} />

        <View style={{ width: '90%', marginTop: 15 }}>
          <TouchableOpacity

            onPress={() => confirmarEliminar(props.route.params.parId)}
            style={{ backgroundColor: '#cd358d', borderRadius: 20, height: 40, justifyContent: 'center' }}>
            <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', height: 30, fontWeight: '600' }}>Eliminar Alumno</Text>

          </TouchableOpacity>
        </View>
      </View>

    </ScrollView>
  )
}

export default VisEditarAlumno

const styles = StyleSheet.create({
  textoRB: {
    borderBottomWidth: 0.5,
    fontWeight: "bold",
    borderRadius: 20,
    height: 35,
    width: 320,
    fontSize: 20,
    alignSelf: 'center',
    borderBottomColor: '#8e93a1',
    textAlign: 'center',
    marginBottom: 15,
    backgroundColor: '#61c4e9',
    marginTop: 15,
  },

  RB: {
    width: '85%',
    fontWeight: 'bold',
    textAlign: 'center',
    height: 30,
    fontSize: 20,
    marginBottom: 10,
    backgroundColor: '#0ea9e3',
    marginLeft: 10
  },

  dropdown: {
    backgroundColor: '#61c4e9',
    margin: 10,
    height: 60,
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
  },

  icon: {
    marginRight: 5,
  },

  placeholderStyle: {
    fontSize: 12,
    color: 'white',
  },

  selectedTextStyle: {
    fontSize: 12,
    color: 'white',
  },

  iconStyle: {
    width: 20,
    height: 20,
  },

  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },

  contenedor: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  fecha: {
    borderBottomWidth: 0.5,
    height: 28,
    width: 275,
    fontSize: 20,
    alignSelf: 'center',
    borderBottomColor: '#8e93a1',
    textAlign: 'center',
    marginBottom: 15,
    backgroundColor: '#0ea9e3',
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

  textoEntrada: {
    fontSize: 20,
    backgroundColor: '#d5dbdb',
    textAlign: 'center',
    borderRadius: 20
  }

})