import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './tp/screens/Home Screens';
import Connexion from './tp/screens/Connexion';
import Inscription from './tp/screens/Inscription';
import Catalogue from './tp/screens/Catalogue';
import Articles from './tp/screens/Articles';
import PanierScreen from './tp/screens/PanierScreen'; // Import par défaut

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Accueil' }}
        />
        <Stack.Screen 
          name="Connexion" 
          component={Connexion}
          options={{ title: 'Connexion' }}
        />
        <Stack.Screen 
          name="Inscription" 
          component={Inscription}
          options={{ title: 'Inscription' }}
        />
        <Stack.Screen 
          name="Catalogue"
          component={Catalogue}
          options={{title:'Catalogue'}}
        />
        <Stack.Screen 
          name="Articles"
          component={Articles}
          options={{title:'Articles'}}
        />
        <Stack.Screen 
          name="Panier"
          component={PanierScreen} // Utilisation correcte
          options={{title:'Panier'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;