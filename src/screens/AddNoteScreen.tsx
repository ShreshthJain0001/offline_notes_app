import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import { saveNote } from "../storage/notesStorage";

export default function AddNoteScreen({ route, navigation }: any) {
  const editingNote = route.params?.note || null;

  const [title, setTitle] = useState(editingNote?.title || "");
  const [content, setContent] = useState(editingNote?.content || "");
  const [imageUri, setImageUri] = useState(editingNote?.imageUri || "");
  const [currentUser, setCurrentUser] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const u = await AsyncStorage.getItem("currentUser");
    if (u) setCurrentUser(u);
  };

  const pickGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const pickCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({});
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const save = async () => {
    if (!title.trim()) {
      return Alert.alert("Error", "Title is required");
    }

    await saveNote(currentUser, {
      title,
      content,
      imageUri,
    }, editingNote?.id || null);

    navigation.goBack();
  };

  return (
    <ScrollView style={{ padding: 10 }}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Note</Text>
      <TextInput
        style={[styles.input, { height: 120 }]}
        value={content}
        onChangeText={setContent}
        multiline
      />

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : null}

      <Button title="Pick From Gallery" onPress={pickGallery} />
      <Button title="Take Photo" onPress={pickCamera} />

      <Button title="Save Note" onPress={save} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 18, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    borderRadius: 10,
    marginVertical: 5,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginVertical: 10,
  },
});
