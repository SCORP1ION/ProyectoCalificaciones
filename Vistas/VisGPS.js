import { Alert, StyleSheet, Text, View, Button, TouchableOpacity} from 'react-native'
import React, { useState, useEffect } from 'react';

import * as Location from "expo-location"

const VisGPS = (props) => {
  // Variables de tipo null, hasta que nos de permiso el usuario  
  const [location, setLocation] = useState({
    latitude: null,
    longitude: null,
  })

  //Pide permiso de geolocalizacion
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'No se pudo acceder a la ubicacion')
      return;
    }

    // Obtener la ubicacion
    const location = await Location.getCurrentPositionAsync({});
    setLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    })
  }
  useEffect(() => {
    getLocation();
  }, [props])

  return (
    <View style={{flex: 1, justifyContent:'center', alignItems: 'center'}}>

      <Text style={{marginBottom:10, fontSize:20}}>
        Latitud: {location.latitude ? location.latitude:'cargando'}
      </Text>
      <Text style={{marginBottom:10, fontSize:20}}>
        Longitud: {location.longitude ? location.longitude: 'cargando'}
      </Text>
      <Button
        title = "Refrescar GPS"
        onPress={getLocation}
      />
      <TouchableOpacity style={{backgroundColor: 'blue', marginTop: 10, borderRadius:30, height: 50, width: 150}}
        onPress={() => props.navigation.navigate('VMapa', {
          lat: parseFloat(location.latitude),
          lon: parseFloat(location.longitude)})}>
        <Text style={{fontSize: 20, fontWeight: 'bold', color: 'while', margin:'auto'}}>Mostrar mapa</Text>
      </TouchableOpacity>
    </View>
  )
}

export default VisGPS



