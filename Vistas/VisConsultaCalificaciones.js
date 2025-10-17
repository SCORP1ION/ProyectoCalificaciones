import React, { useState, } from 'react';
import { View, Text, FlatList, ActivityIndicator ,StyleSheet,ScrollView,Button, TouchableOpacity } from 'react-native';
import {ListItem, Avatar} from 'react-native-elements'


const VisConsultaCalificaciones = (props) => {
    const [alumnos, setAlumnos] = useState([]);
    const [loading, setLoading] = useState(true);

     const Entregar = async () => {
       try {
        const snapshot = await conexion
            .collection('tblCalificaciones')
            .orderBy('calMateria.calMatDescripcion') 
            .get();

        const alumnosData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        setAlumnos(alumnosData);
    } catch (error) {
        console.error("Error al consultar:", error);
    } 
    finally {
        setLoading(false);
    }
        
     };
   
       return (
       <ScrollView>
           <TouchableOpacity
                onPress={() => Entregar()} 
                style={styles.texto}
            >
                <Text style={{ color: 'white',fontSize:20 }}>Consulta de calificaciones</Text>

            </TouchableOpacity > 
           {
            alumnos.map((alumnos) => {
                return (
                 <ListItem  key={alumnos.id} 
                 bottomDivider
                >  
                   <ListItem.Content  style={{backgroundColor: "#93e789",borderRadius:10,alignItems:"center",width:"100%"}} >
                        <View style={{flex:'1',flexDirection:"row"}}>
                        
                                <View style={{flex:4}}>
                                    <ListItem.Title>{alumnos.calAluNC}   {alumnos.calAluNombre}</ListItem.Title>
                                    <ListItem.Subtitle>{alumnos.calMateria?.calMatDescripcion}  </ListItem.Subtitle>
                                </View>

                                <View style={{flex:1}}>
                                        <Text style={styles.textoCal}> {alumnos.calMateria.calificaciones?.cal_1Op} </Text>
                                </View>
                            
                        </View>
                   </ListItem.Content>
                </ListItem>
                
                 );
   
             })}

             
       </ScrollView>
   
   ); 
};

export default VisConsultaCalificaciones;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
   texto: {
    backgroundColor: '#7faf3b',
    width: '100%',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    color:"white",
    fontSize:20,
    textAlign:'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  textoCal: {
    backgroundColor:"#df5062",
    fontSize:25,
    fontWeight:"bold",
    height:50,
    textAlign:"center",
    borderRadius:10,
    color:"white",
  }
})