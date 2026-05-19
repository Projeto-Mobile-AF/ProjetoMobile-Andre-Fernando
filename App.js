import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack'

import LoginScreen from './Screens/LoginScreen';
import Feed from './Screens/Feed';
import CadastroScreen from './Screens/CadastroScreen';
import GruposScreen from './Screens/GruposScreen';
import GrupoScreen from './Screens/GrupoScreen';
import Perfil from './Screens/Perfil';
import UploadScreen from './Screens/UploadSreen';
import Comentario from './Components/Comentario';
import Configuracoes from './Screens/ConfigScreen';
import Notificacao from './Screens/Notificacao';



const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: '#FFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerStyle: { backgroundColor: "#3d4d6d" }
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Grupos" component={GruposScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Feed" component={Feed} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Grupo" component={GrupoScreen} options={{ headerShown: false }} />
        <Stack.Screen name='Perfil' component={Perfil} options={{ headerShown: false }} />
        <Stack.Screen name='Upload' component={UploadScreen} />
        <Stack.Screen name='Comentario' component={Comentario} />
        <Stack.Screen name='Notificacao' component={Notificacao} options={{ title: 'Notificações' }} />
        <Stack.Screen name='Configuração' component={Configuracoes} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
