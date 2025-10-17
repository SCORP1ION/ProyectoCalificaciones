import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Platform, Alert, Button } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

// Configurar cómo manejar las notificaciones cuando la app está en primer plano
Notifications.setNotificationHandler({
  handleNotification: async () => ({ 
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function VisNotificaciones() {
  const [expoPushToken, setExpoPushToken] = useState('');
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Registrar y obtener token
    registerForPushNotificationsAsync().then(token => {
      if (token) {
        setExpoPushToken(token);
        console.log("✅ Token de Expo:", token);
      }
    });

    // Escuchar notificaciones recibidas
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log("📩 Notificación recibida:", notification);
    });

    // Escuchar respuestas del usuario a notificaciones
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      console.log("📲 Interacción con la notificación:", response);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Token Expo Push:</Text>
      <Text selectable style={{ marginVertical: 10, fontSize: 14 }}>{expoPushToken || 'Generando token...'}</Text>

      <Button title="Enviar notificación local" onPress={async () => {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "🔔 Notificación local",
            body: "Esta es una notificación enviada localmente.",
          },
          trigger: { seconds: 2 },
        });
      }} />
    </View>
  );
}

// Función para registrar notificaciones y obtener el token
async function registerForPushNotificationsAsync() {
  if (!Device.isDevice) {
    Alert.alert('Solo dispositivos físicos pueden recibir notificaciones push');
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('Permisos denegados para notificaciones push');
    return;
  }

  // Obtener el token de Expo
  const { data: token } = await Notifications.getExpoPushTokenAsync();
  console.log("🎯 Token obtenido:", token);

  // Configuración adicional para Android
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}
