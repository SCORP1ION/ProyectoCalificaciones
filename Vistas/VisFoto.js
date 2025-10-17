import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
// import * as FileSystem from 'expo-file-system';

const VisFoto = ({nc}) => {
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Configuración de Cloudinary
  const cloudName = 'dfo7xkwo9'; // Reemplaza con tu cloud name
  const uploadPreset = 'imgPCalificaciones'; // Reemplaza con tu upload preset

  // Seleccionar imagen de la galería
  const pickImage = async () => {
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
      const fileName = nc;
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
      } else {
        Alert.alert('Error', 'No se pudo subir la imagen');
        console.error("Error en la respuesta:", result);
      }
    } catch (error) {
      Alert.alert('Error', 'Error al subir la imagen');
      console.error("Error en la carga:", error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      {image && (
        <Image
          source={{ uri: image }}
          style={{ width: 200, height: 200, marginBottom: 20 }}
        />
      )}

      <TouchableOpacity
        onPress={pickImage}
        style={{
          backgroundColor: '#007BFF',
          padding: 10,
          borderRadius: 5,
          marginBottom: 10,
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
        }}
      >
        <Text style={{ color: 'white' }}>
          {uploading ? 'Subiendo...' : 'Subir a Cloudinary'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VisFoto;