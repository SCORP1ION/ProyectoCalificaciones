import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, SafeAreaView, Button } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'
import RadioButtonGroup, { RadioButtonItem } from 'expo-radio-button'
import AntDesign from '@expo/vector-icons/AntDesign';
import React, { useState } from 'react'
import DateTimePicker from '@react-native-community/datetimepicker';
import VisFoto from './VisFoto';
import VisVerFoto from './VisVerFoto';

const VisAltaAlumnos = (props) => {

  const [alumno, setAlumno] = useState({
    aluNC: '',
    aluNombre: '',
    aluCorreo: '',
    aluTelefono: '',
    aluSexo: 'Femenino',
    aluFNac: '',
  })

  //datepicker seleccionar fecha de nacimiento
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


  const ActualizarTexto = (campo, valor) => {
    setAlumno({ ...alumno, [campo]: valor })
  }

  const agregaAlumno = async () => {
    // Validacion de agregar todos los datos
    if (alumno.aluNC === '' || alumno.aluNombre === '' || alumno.aluCorreo === '' || alumno.aluTelefono === '' || alumno.aluSexo === '') {
      alert('Favor de llenar todos los campos')
    } else {
      try {
        await conexion
          .collection('tblAlumnos')
          .add({
            aluNC: alumno.aluNC,
            aluNombre: alumno.aluNombre,
            aluCorreo: alumno.aluCorreo,
            aluTelefono: alumno.aluTelefono,
            aluCarrera: carrera.aluCarrera,
            aluSexo: sexo,
            aluFNac: date.toLocaleString([], { dateStyle: 'medium' }),
          })
        alert('Alumno registrado correctamente')
        props.navigation.navigate('VisAlumnos')
      } catch (err) {
        alert(err.message)
      }
    }
  }


  const seleccionarSexo = (valor) => {
    setSexo(valor)
  }

  const [sexo, setSexo] = useState('Femenino');

  const [carrera, setCarrera] = useState({
    aluCarrera: "Seleccione una carrera..."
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
    { label: 'Gastronimia', value: '6' },
  ]


  return ( 
    <ScrollView>

      <View style={styles.contenedor}>
        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Numero de control</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escribe tu numero de control'
            onChangeText={(valor) => ActualizarTexto('aluNC', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Nombre Completo</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Escribe tu nombre completo'
            onChangeText={(valor) => ActualizarTexto('aluNombre', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Correo</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Correo institucional'
            onChangeText={(valor) => ActualizarTexto('aluCorreo', valor)}
          />
        </View>

        <View style={{ width: '90%' }}>
          <Text style={styles.texto}>Numero telefonico</Text>
          <TextInput style={styles.textoEntrada}
            placeholder='Numero de telefono personal'
            onChangeText={(valor) => ActualizarTexto('aluTelefono', valor)}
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

        <SafeAreaView>
          <View >
            <Button onPress={showDatepicker} title="Fecha de nacimiento..." />
          </View>
          <Text style={styles.fecha} >Fecha: {date.toLocaleString([], { dateStyle: 'medium' })}</Text>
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

          <View style={{width: 400, height: 'auto', alignSelf:'center', alignItems: 'center'}}>
              {alumno.aluNC != '' ?(
                <VisFoto nc={alumno.aluNC}/>
              ):(
                <VisVerFoto/> 
              )}
          </View>

        <View style={{ width: '90%', marginTop: 15 }}>
          <TouchableOpacity
            onPress={() => agregaAlumno()}
            style={{ backgroundColor: '#2489f1', borderRadius: 20, height: 40, justifyContent: 'center' }}
          >
            <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', height: 30, fontWeight: '600' }}>Guardar Alumno</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  )
}

export default VisAltaAlumnos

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
    fontSize: 15,
    alignSelf: 'center',
    borderBottomColor: '#8e93a1',
    textAlign: 'center',
    marginBottom: 15,
    backgroundColor: '#727777',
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
