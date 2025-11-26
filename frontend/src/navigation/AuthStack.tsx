import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from '../screens/SignIn';
import SignUp from '../screens/SignUp';
import NotesList from '../screens/NotesList';
import NoteEditor from '../screens/NoteEditor';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator initialRouteName="SignIn">
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="Notes" component={NotesList} />
      <Stack.Screen name="Editor" component={NoteEditor} />
    </Stack.Navigator>
  );
}
