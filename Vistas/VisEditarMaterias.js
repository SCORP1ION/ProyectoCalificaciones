import { Alert, StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown'
import { Divider } from 'react-native-paper';
import AntDesign from '@expo/vector-icons/AntDesign';

const VisEditarMaterias = (props) => {

    const [materias, setMaterias] = useState({
        matClave: '',
        matCarrera: '',
        matCreditos: '',
        matDescripcion: '',
        matPlan: ''
    }) 
 
    const Actualizar = (campo, valor) => {
        setMaterias({ ...materias, [campo]: valor })
    }

    const [Carrera, setCarrera] = useState({
        matCarrera: ''
    })

    const ActualizarCarrera = (campo, valor) => {
        setCarrera({ ...Carrera, [campo]: valor })
    }

    const materiasDisponiles = [
        { label: 'Ingenieria en Sistemas', value: '1' },
        { label: 'Ingenieria en Electromecanica', value: '2' },
        { label: 'Ingenieria en Gestion', value: '3' },
        { label: 'Turismo', value: '4' },
        { label: 'Arquitectura', value: '5' },
        { label: 'Gastronimia', value: '6' },
    ]
    // Funcion para mostrar datos de Firebase por el token 
    const obtenerMateriaPorId = async (Id) => {
        try {
            await conexion.collection('tblMaterias').doc(Id).get().then((documentSnapshot) => {
                if (documentSnapshot.exists) {
                    setMaterias({
                        matClave: documentSnapshot.data().matClave,
                        matCarrera: documentSnapshot.data().matCarrera,
                        matCreditos: documentSnapshot.data().matCreditos,
                        matDescripcion: documentSnapshot.data().matDescripcion,
                        matPlan: documentSnapshot.data().matPlan
                    })
                }
            })
        } catch (error) {
            Alert.alert('Error en', error.message)
        }
    }
    // Funcion para actualizar materias 
    const ActualizarMaterias = async (Id) => {
        try {
            await conexion.collection('tblMaterias').doc(Id).update({
                matCarrera: materias.matCarrera,
                matClave: materias.matClave,
                matCreditos: materias.matCreditos,
                matDescripcion: materias.matDescripcion,
                matPlan: materias.matPlan
            }).then(() => {
                Alert.alert('Exito', 'Materia actualzada')
                props.navigation.navigate('VisMaterias')
            })
        } catch (error) {
            Alert.alert('Error en', error.message)
        }
    }
    useEffect(() => {
        obtenerMateriaPorId(props.route.params.matId)
        ActualizarCarrera("matCarrera", props.route.params.parCarrera)
    }, [props])


    // Funcion para eliminar materias 
    const eliminarMateria = async (Id) => {
        try {
            await conexion.collection('tblMaterias').doc(Id).delete().then(() => {
                Alert.alert('Confirmado', 'Materia eliminada')
                props.navigation.navigate('VisMaterias')
            })
        } catch (error) {
            Alert.alert('Error en', error.message)
        }
    }

    // Funcion para confirmar eliminacion 
    const ConfirmarEliminacion = () => {
        Alert.alert('Eliminar materias', '¿Esta seguro que desea elminar la materia?', [
            { text: 'si', onPress: () => eliminarMateria(props.route.params.matId) },
            { text: 'No', onPress: () => Alert.alert('Cancelado', 'Eliminacion cancelada') }
        ])
    }

    return (
        <ScrollView>
            <View style={styles.contenedor}>
                <Text style={styles.titulo}>Formulario para modificar</Text>
                <View style={{ width: '90%' }}>
                    <Text style={styles.texto}>Clave de la materia</Text>
                    <TextInput style={styles.textoEntrada}
                        placeholder='Escriba la clave de la materia'
                        value={materias.matClave}
                        onChangeText={(valor) => Actualizar('matClave', valor)}
                    />
                </View>

                <View style={{ width: '90%' }}>
                    <Text style={styles.texto}>Descripcion de la materia</Text>
                    <TextInput style={styles.textoEntrada}
                        placeholder='Describa la materia'
                        value={materias.matDescripcion}
                        onChangeText={(valor) => Actualizar('matDescripcion', valor)}
                    />
                </View>

                <View style={{ width: '90%' }}>
                    <Text style={styles.texto}>Plan de la materia</Text>
                    <TextInput style={styles.textoEntrada}
                        placeholder='Escriba el plan de la materia'
                        value={materias.matPlan}
                        onChangeText={(valor) => Actualizar('matPlan', valor)}
                    />
                </View>

                <View style={{ width: '90%' }}>
                    <Text style={styles.texto}>Creditos de la materia</Text>
                    <TextInput style={styles.textoEntrada}
                        placeholder='Escriba los creditos de la materia'
                        value={materias.matCreditos}
                        onChangeText={(valor) => Actualizar('matCreditos', valor)}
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
                            placeholder={Carrera.matCarrera}
                            searchPlaceholder="Search..."
                            onChange={(item) => ActualizarCarrera('matCarrera', item.label)}
                            renderLeftIcon={() => (
                                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
                            )}
                        />
                    </View>
                </View>

                <View style={{ width: '90%', margin: 15 }}>
                    <TouchableOpacity
                        onPress={() => ActualizarMaterias()}
                        style={{ backgroundColor: '#2489f1', borderRadius: 20, height: 40, justifyContent: 'center' }}
                    >
                        <Text style={{ textAlign: 'center', fontSize: 20, fontWeight: '700' }}>Actualizar materias</Text>
                    </TouchableOpacity>
                </View>

                <Divider style={{ borderBottomWidth: 2, borderBottomColor: '#AAB1AA' }} />

                <View style={{ width: '90%', marginTop: 15 }}>
                    <TouchableOpacity
                        onPress={() => ConfirmarEliminacion(props.route.params.matId)}
                        style={{ backgroundColor: '#cd358d', borderRadius: 20, height: 40, justifyContent: 'center' }}>
                        <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', height: 30, fontWeight: '600' }}>Eliminar materia</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    )
}

export default VisEditarMaterias

const styles = StyleSheet.create({
    dropdown: {
        backgroundColor: '#61c4e9',
        margin: 10,
        height: 60,
        borderBottomColor: 'gray',
        borderBottomWidth: 0.5,
    },

    contenedor: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    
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

    titulo: {
        marginTop: 15,
        fontWeight: '900',
        fontSize: 20
    }
}) 