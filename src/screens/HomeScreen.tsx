import { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NoteItem from "../components/NoteItem";
import { getNotes } from "../storage/notesStorage";
import { logoutUser } from "../storage/authStorage";

export default function HomeScreen({ navigation }: any) {
  const [currentUser, setCurrentUser] = useState("");
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const u = await AsyncStorage.getItem("currentUser");
    if (u) {
      setCurrentUser(u);
      const n = await getNotes(u);
      setNotes(n);
    }
  };

  const filtered = notes.filter((n: any) =>
    `${n.title} ${n.content}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Text style={{ fontSize: 20, marginBottom: 5 }}>Hello {currentUser}</Text>

      <Button title="Logout" onPress={async () => { await logoutUser(); navigation.replace("Login"); }} />

      <TextInput
        placeholder="Search notes"
        value={search}
        onChangeText={setSearch}
        style={{
          borderWidth: 1,
          borderColor: "#aaa",
          padding: 10,
          borderRadius: 10,
          marginVertical: 10,
        }}
      />

      <Button title="Add Note" onPress={() => navigation.navigate("AddNote")} />

      <FlatList
        data={filtered}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            note={item}
            onPress={() => navigation.navigate("ViewNote", { note: item })}
          />
        )}
      />
    </View>
  );
}
