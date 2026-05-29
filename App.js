import React from "react";
import Principal from './src/componentes/Principal';
import DockerTela from './src/componentes/DockerTela';
import LinuxTela from './src/componentes/LinuxTela';
import BancoTela from './src/componentes/BancoTela';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Principal">
        
        <Stack.Screen 
          name="Principal" 
          component={Principal} 
          options={{ 
            title: "Menu Principal", 
            headerStyle: { backgroundColor: "#1a2a3a" }, 
            headerTintColor: '#FFFFFF' 
          }} 
        />

        <Stack.Screen 
          name="DockerTela" 
          component={DockerTela} 
          options={{ 
            title: "Docker - Curiosidades", 
            headerStyle: { backgroundColor: "#1a2a3a" }, 
            headerTintColor: '#FFFFFF' 
          }} 
        />

        <Stack.Screen 
          name="LinuxTela" 
          component={LinuxTela} 
          options={{ 
            title: "Linux Mint - Curiosidades", 
            headerStyle: { backgroundColor: "#1a2a3a" }, 
            headerTintColor: '#FFFFFF' 
          }} 
        />

        <Stack.Screen 
          name="BancoTela" 
          component={BancoTela} 
          options={{ 
            title: "BD - Curiosidades", 
            headerStyle: { backgroundColor: "#1a2a3a" }, 
            headerTintColor: '#FFFFFF' 
          }} 
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;