import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
//import * as FileSystem from 'expo-file-system';

const VisEditarFoto = ({nc}) => {
  
// Configuración de Cloudinary
  const cloudName = 'dfo7xkwo9'; // Reemplaza con tu cloud name
  const uploadPreset = 'imgPCalificaciones'; // Reemplaza con tu upload preset


  const imageUrl = `https://res.cloudinary.com/${cloudName}/image/upload/alumnos/${nc}.jpg`;
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setImage(imageUrl)
  }, []); 

  // Seleccionar imagen de la galería
  const pickImage = async () => {
    //setImage(imageUrl);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    }
  };

  // Subir imagen a Cloudinary
  const uploadImage = async () => {
    
    if (!image) {
      Alert.alert('Error', 'Selecciona una imagen primero');
      return;
    }

    setUploading(true);

    try {
        
        const fileName = {nc};
        const formData = new FormData(); // Crear FormData
        formData.append('file', {
          uri: image,
          type: 'image/jpeg', // o el tipo correcto de tu imagen
          name: fileName
        });
  
        formData.append('upload_preset', uploadPreset);
        formData.append('public_id', fileName);
        formData.append('folder', 'alumnos');
        formData.append('auto_folder', 'false');
  
      // Subir a Cloudinary
      const response = await fetch(
        
        `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
        {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      const result = await response.json();
      if (result.secure_url) {
       
        Alert.alert('Éxito', 'Imagen subida correctamente');
        console.log('URL de la imagen:', result.secure_url);
        console.log('Nombre de la imagen:', result.name);
      } else {
        Alert.alert('Error', 'No se pudo subir la imagen');
        console.error("---pp");
        console.error(result);
      }
    } catch (error) {
      Alert.alert('Error', 'Error al subir la imagen');
     
      console.error(error);
      console.error("---");
      console.error(data.name);
    } finally {
      setUploading(false);
    }
  };

  return (
<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {(
        <Image
          source={{ uri: image}}
          style={{ width: 250, height: 250, marginBottom: 20 }}
        />
      )}
    <View style={{flex:1,flexDirection:"row"}}>
      <TouchableOpacity
        onPress={pickImage}
        style={{
          backgroundColor: '#007BFF',
          padding: 10,
          borderRadius: 5,
          marginBottom: 30,
         
        }}
      >
        <Text style={{ color: 'white' }}>Seleccionar imagen</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={uploadImage}
        disabled={uploading}
        style={{
          backgroundColor: uploading ? '#6C757D' : '#28A745',
          padding: 10,
          borderRadius: 5,
          marginBottom:30,
        }}
      >
        <Text style={{ color: 'white' }}>
          {uploading ? 'Subiendo...' : 'Subir a Cloudinary'}
        </Text>
      </TouchableOpacity>
    </View>
</View>
  );
};

export default VisEditarFoto;