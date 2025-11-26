import React, { useEffect } from 'react';
import { View, Button, Text, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { RootState } from '../store';
import { setNotes } from '../store/slices/notesSlice';
import { api } from '../config/api';

export default function NotesList({ navigation }: any) {
  const auth = useSelector((state: any) => state.auth);
  const notes = useSelector((state: any) => state.notes);
  const dispatch = useDispatch();

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get('/api/notes', { headers: { Authorization: `Bearer ${auth.accessToken}` } });
        dispatch(setNotes(res.data));
      } catch (e) { console.log(e); }
    }
    load();
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <Button title="New Note" onPress={() => navigation.navigate('Editor')} />
      <FlatList data={notes} keyExtractor={(_, i) => String(i)} renderItem={({ item }: any) => (
        <View style={{ padding: 8, borderBottomWidth: 1 }}>
          <Text>{item.title}</Text>
          <Text numberOfLines={2}>{item.content}</Text>
        </View>
      )} />
    </View>
  );
}
