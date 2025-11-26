import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { api } from '../config/api';

export default function NoteEditor({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const auth = useSelector((state: any) => state.auth);

  async function save() {
    try {
      await api.post('/api/notes', { title, content }, { headers: { Authorization: `Bearer ${auth.accessToken}` }});
      navigation.navigate('Notes');
    } catch (e: any) { Alert.alert('Save failed', e.response?.data || e.message); }
  }

  return (
    <View style={{ padding: 16 }}>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput placeholder="Content" value={content} onChangeText={setContent} multiline style={{ height: 200 }} />
      <Button title="Save" onPress={save} />
    </View>
  );
}
