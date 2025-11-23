import AsyncStorage from "@react-native-async-storage/async-storage";
import { v4 as uuidv4 } from "uuid";

export const getNotes = async (username: string) => {
  const data = await AsyncStorage.getItem(`notes_${username}`);
  return data ? JSON.parse(data) : [];
};

export const saveNote = async (
  username: string,
  note: any,
  noteId: string | null
) => {
  const notes = await getNotes(username);

  if (noteId) {
    // update existing
    const updated = notes.map((n: any) =>
      n.id === noteId ? { ...n, ...note, updatedAt: Date.now() } : n
    );
    await AsyncStorage.setItem(`notes_${username}`, JSON.stringify(updated));
  } else {
    // new
    const newNote = {
      id: uuidv4(),
      title: note.title,
      content: note.content,
      imageUri: note.imageUri || "",
      updatedAt: Date.now(),
    };
    await AsyncStorage.setItem(
      `notes_${username}`,
      JSON.stringify([newNote, ...notes])
    );
  }
};

export const deleteNote = async (username: string, id: string) => {
  const notes = await getNotes(username);
  const filtered = notes.filter((n: any) => n.id !== id);
  await AsyncStorage.setItem(`notes_${username}`, JSON.stringify(filtered));
};
