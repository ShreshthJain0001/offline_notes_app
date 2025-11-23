import { useState, useEffect } from "react";
import { View, TextInput, StyleSheet, Button, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function EditNoteScreen({ route, navigation }: any) {
  const { note } = route.params;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const updateNote = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert("Error", "Please fill in both fields");
      return;
    }

    try {
      const stored = await AsyncStorage.getItem("NOTES");
      const notes = stored ? JSON.parse(stored) : [];

      const updatedNotes = notes.map((n: any) =>
        n.id === note.id ? { ...n, title, content } : n
      );

      await AsyncStorage.setItem("NOTES", JSON.stringify(updatedNotes));

      navigation.goBack();
    } catch (error) {
      console.log("Update error:", error);
    }
  };

  const deleteNote = async () => {
    try {
      const stored = await AsyncStorage.getItem("NOTES");
      const notes = stored ? JSON.parse(stored) : [];

      const updatedNotes = notes.filter((n: any) => n.id !== note.id);

      await AsyncStorage.setItem("NOTES", JSON.stringify(updatedNotes));

      navigation.navigate("NotesList");
    } catch (error) {
      console.log("Delete error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Write your note here..."
        style={[styles.input, styles.textArea]}
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Button title="Update Note" onPress={updateNote} />
      <View style={{ height: 10 }} />
      <Button title="Delete Note" color="red" onPress={deleteNote} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  textArea: {
    height: 150,
    textAlignVertical: "top",
  },
});
