
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/Home';
import { StackScreen } from 'react-native-screens';
import Connexion from '../../Connexion';
import Inscription from '../../Inscription';
import Catalogue from '../../Catalogue';
import Articles from '../../Articles';





const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home"  component={HomeScreen} />
      <Stack.Screen name="Connexion" component={Connexion}/>
      <Stack.Screen name={Inscription} component={Inscription}/>
      <Stack.Screen name="Catalogue" component={Catalogue}/>
      <Stack.Screen name ={Articles} component={Articles}/>


     
    </Stack.Navigator>
  );
}