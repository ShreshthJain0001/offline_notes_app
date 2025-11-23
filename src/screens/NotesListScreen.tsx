import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Button,
} from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

type Note = {
  id: string;
  title: string;
  body: string;
  imageUri?: string;
  updatedAt: number;
};

export default function NotesListScreen({ navigation }: any) {
  const { user, logout } = useAuth();
  const isFocused = useIsFocused();

  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<'updated_desc' | 'updated_asc' | 'title_asc' | 'title_desc'>(
    'updated_desc'
  );

  // Load notes for this user
  const loadNotes = async () => {
    if (!user) return;

    const stored = await AsyncStorage.getItem(`notes_${user.username}`);
    const data = stored ? JSON.parse(stored) : [];
    setNotes(data);
  };

  useEffect(() => {
    if (isFocused) loadNotes();
  }, [isFocused]);

  // Filter notes by search
  const filteredNotes = notes.filter(
    n =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.body.toLowerCase().includes(search.toLowerCase())
  );

  // Sorting
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    switch (sortMode) {
      case 'updated_desc':
        return b.updatedAt - a.updatedAt;
      case 'updated_asc':
        return a.updatedAt - b.updatedAt;
      case 'title_asc':
        return a.title.localeCompare(b.title);
      case 'title_desc':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  const renderItem = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={styles.noteCard}
      onPress={() => navigation.navigate('EditNote', { note: item })}
    >
      {item.imageUri && (
        <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
      )}
      <View style={{ flex: 1 }}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.preview} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Notes</Text>

      <TextInput
        placeholder="Search notes..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.sortRow}>
        <Button title="Updated ↑" onPress={() => setSortMode('updated_asc')} />
        <Button title="Updated ↓" onPress={() => setSortMode('updated_desc')} />
        <Button title="Title A-Z" onPress={() => setSortMode('title_asc')} />
        <Button title="Title Z-A" onPress={() => setSortMode('title_desc')} />
      </View>

      <FlatList
        data={sortedNotes}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={{ marginTop: 10 }}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('EditNote')}
      >
        <Text style={styles.addText}>+ Add Note</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
