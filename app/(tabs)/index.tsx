import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../../components/HomeScreen';
import Student from '../../components/StudentCardScreen';
import Group from '../../components/GroupCardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Student"
          component={Student}
        />

        <Stack.Screen
          name="Group"
          component={Group}
        />

      </Stack.Navigator>
    
  );
}
