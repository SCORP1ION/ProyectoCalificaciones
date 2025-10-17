import React, { useState } from 'react';
import { Image, View, ActivityIndicator, StyleSheet } from 'react-native';

const VisVerFoto = ({nc}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const width = 250;
  const height = 200;
  const cloudName = 'dfo7xkwo9'; //poner su caloudname
  const imageUrl = `https://res.cloudinary.com/${cloudName}/image/upload/alumnos/${nc}.jpg`;

  return (
    <View style={[styles.container, { width, height }]}>
      {isLoading && !hasError && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#0000ff" />
        </View>
      )}
      
      {hasError ? (
        <View style={styles.errorContainer}>
          {/* Puedes poner una imagen de placeholder o un mensaje */}
        </View>
      ) : (
        <Image
          source={{ uri: imageUrl }} 
          style={styles.image}
          resizeMode="contain"
          onLoadStart={() => setIsLoading(true)}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor:'gray',
  },
  image: {
    width: '100%',
    height: '100%'
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5'
  },
  errorContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5'
  }
});

export default VisVerFoto;