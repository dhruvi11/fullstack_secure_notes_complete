import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';
import { api } from '../config/api';

export default function SignUp({ navigation }: any) {
  const [email, setEmail] = useState('dhruvika@gmail.com');
  const [password, setPassword] = useState('Dhruvi@1057');

  async function signup() {
    try {
      await api.post('/api/auth/signup', { email, password });
      Alert.alert('Signed up', 'Please sign in');
      navigation.navigate('SignIn');
    } catch (error: any) { Alert.alert('Signup failed>>> ', error.message); }
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput placeholder="Password" value={password} secureTextEntry onChangeText={setPassword} />
      <Button title="Sign Up" onPress={signup} />
    </View>
  );
}
