import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, useNavigation, DrawerActions } from '@react-navigation/native';
import { createDrawerNavigator, DrawerItemList } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Entypo';
import AntDesign from '@expo/vector-icons/AntDesign';

import VisInicio from './VisInicio';
import VisGPS from './VisGPS';
import VisListaAlumnos from './VisListaAlumnos';
import VisListaMaterias from './VisListaMaterias';
import VisIoT from './VisIoT';
import VisAltaAlumnos from './VisAltaAlumnos';
import VisEditarAlumno from './VisEditarAlumnos';
import VisMapa from './VisMapa';
import VisAltaMaterias from './VisAltaMaterias';
import VisEditarMaterias from './VisEditarMaterias';
import VisFoto from './VisFoto';
import VisVerFoto from './VisVerFoto'
import VisEditarFoto from './VisEditarFoto';
import VisCapturaCalificaiones from './VisCapturaCalificaciones';
import VisConsultaCalificaciones from './VisConsultaCalificaciones';
import VisNotificaciones from './VisNotificaciones';
import VisPermisoNotificaciones from './VisPermisoNotificaciones';

const DrawerApp = () => {
  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator screenOptions={{
      statusBarcolor: '#0163d2',
      headerStyle: {
        backgroundColor: '#0163d2'
      },
      headerTintColor: '#fff',
      headerTitleAlign: 'center',
      headerTitle: 'App de Alumnos',
      headerShown: true,
    }}>
      <Drawer.Screen name="VInicio" component={VisInicio} options={{
        title: 'Home',
        drawerIcon: config => <Icon
          size={23}
          name="home" />
      }} />
      <Drawer.Screen name="VIGPS" component={VisGPS} options={{
        title: 'GPS',
        drawerIcon: config => <Icon
          size={23}
          name="location" />
      }} />

      <Drawer.Screen name='VisAlumnos' component={VisListaAlumnos} options={{
        title: 'Alumnos',
        drawerIcon: config => <Icon
          size={23}
          name='user' />
      }} />
      <Drawer.Screen name='VisMaterias' component={VisListaMaterias} options={{
        title: 'Materias',
        drawerIcon: config => <Icon
          size={23}
          name='book' />
      }} />
      <Drawer.Screen name="VIIot" component={VisIoT} options={{
        title: 'Monitoreo de temperatura',
        drawerIcon: config => <Icon
          size={23}
          name='cloud' />
      }} />

      <Drawer.Screen name="VIFoto" component={VisFoto} options={{
        title: 'Foto',
        drawerIcon: config => <Icon
          size={23}
          name='camera'
        />
      }} />

      <Drawer.Screen name="VICaptura" component={VisCapturaCalificaiones} options={{
        title: 'Calificaciones',
        drawerIcon: config => <AntDesign
          name="form"
          size={24}
          color="black" />
      }} />

      <Drawer.Screen name="ViAltaMateria" component={VisAltaMaterias}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name="VIAltaAlumnos" component={VisAltaAlumnos}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name='ViEditarAlumnos' component={VisEditarAlumno}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name="VMapa" component={VisMapa}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name='ViEditarMaterias' component={VisEditarMaterias}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name='ViVerFoto' component={VisVerFoto}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name='VIConsulCali' component={VisConsultaCalificaciones}
        options={{ drawerItemStyle: { display: 'none' } }} />

      <Drawer.Screen name='ViEdiFoto' component={VisEditarFoto}
        options={{drawerItemStyle: {display: 'none'}}}/>

      <Drawer.Screen name='ViPermisoNotificaciones' component={VisPermisoNotificaciones}
        options={{
          title: 'Permiso notificacion'
        }}/>

      <Drawer.Screen name='ViNotificacion' component={VisNotificaciones} options={{
        title: 'Notificacion',
        drawerIcon: config => <Icon
        size={23}
        name='notification'
        />
      }}
      />

    </Drawer.Navigator>
  )
}

function VisMenu() {
  return (
    <DrawerApp />
  );
}


export default VisMenu;