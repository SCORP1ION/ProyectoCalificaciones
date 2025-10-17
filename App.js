import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

const Stack= createStackNavigator()

import VisLogin from './Vistas/VisLogin';
import VisMenu from './Vistas/VisMenu';


function MyStack(){
  return(
    <Stack.Navigator>
       <Stack.Screen name='VLogin' component={VisLogin} options={{title:'Acceder'}}/>
       <Stack.Screen name='VMenu' component={VisMenu} options={{headerShown:false}}/>     
    </Stack.Navigator>
  );
}

function App(){
  return(
  <NavigationContainer>
    <MyStack/>  
  </NavigationContainer>
  );
}

export default App;