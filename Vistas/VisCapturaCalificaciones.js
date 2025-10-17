import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator,TextInput,TouchableOpacity,Text,Alert } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import VisConsultaCalificaciones from './VisConsultaCalificaciones';


const VisCapturaCalificaiones = () => {
  // Estados para los dropdowns
  const [materias, setMaterias] = useState([]);
  const [alumnos, setAlumnos] = useState([])
  const [selectedMateria, setSelectedMateria] = useState(null);
  const [selectedAlumno, setSelectedAlumno] = useState(null);
  const [calificacion, setCalificacion] = useState('');
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const rsAlumnos = [materiasSnapshot,alumnosSnapshot]= await Promise.all([
        conexion.collection('tblMaterias').get(),
        conexion.collection('tblAlumnos').get(),
        
      ]);

        const materiasData = materiasSnapshot.docs.map(doc => ({
          label: doc.data().matClave+"-"+doc.data().matDescripcion,  
          value: doc.id,          
          clave: doc.data().matClave,
        }));

        const alumnosData = alumnosSnapshot.docs.map(doc => ({
          label: doc.data().aluNC+"-"+doc.data().aluNombre,  
          value: doc.id,
          nombre: doc.data().aluNombre, 
        }));

        setMaterias(materiasData);
        setAlumnos(alumnosData);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();


  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  const guardarCalificacion = async () => {
    if ( !selectedMateria || !selectedAlumno || calificacion == '' ) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }else{
      try {
        await conexion
        .collection('tblCalificaciones')
        .doc()
        .set({
          calAluNC: selectedAlumno.split("-")[0],
          calAluNombre: selectedAlumno.split("-")[1],
          calMateria: {
            calMatClave: selectedMateria.split("-")[0],
            calMatDescripcion: selectedMateria.split("-")[1],
            calificaciones: {  
              cal_1Op: calificacion,
              cal_2Op: calificacion
            }
          }
        });
          Alert.alert(
            'Calificación guardada',
            `Calificación: ${calificacion}`
          );
      }
      catch (err) {
        alert(err.message)
      }
    }
    
  };

  return (
    <View style={styles.container}>
       <Text style={styles.title}>Profesor: Jose Martin Villalobos</Text>

      {/* Dropdown para las materias */}
      <Dropdown
        style={styles.dropdown}
        placeholder="Selecciona una materia"
        data={materias}
        labelField="label"
        valueField="value"
        value={selectedMateria}
        onChange={item => setSelectedMateria(item.label)}
        search
        searchPlaceholder="Buscar materia..."
      />

      {/* Dropdown para los alumnos */}
      <Dropdown
        style={styles.dropdown}
        placeholder="Selecciona un alumno"
        data={alumnos}
        labelField="label"
        valueField="value"
        value={selectedAlumno}
        onChange={item => setSelectedAlumno(item.label)}
        search
        searchPlaceholder="Buscar alumno..."
      />
      {/* Caja de texto */}
      <TextInput
        style={styles.input}
        placeholder="Ingresa la calificación"
        value={calificacion}
        onChangeText={setCalificacion}
        keyboardType='numeric'
      />

      {/* Botón */}
      <TouchableOpacity style={styles.button} onPress={guardarCalificacion}>
        <Text style={styles.buttonText}>Asignar calificación</Text>
      
      </TouchableOpacity>
      <VisConsultaCalificaciones />
    </View>
  );
};

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  dropdown: {
    backgroundColor: 'white',
    marginBottom: 15,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom:20,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    marginBottom:40,
  },
  text: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default VisCapturaCalificaiones;