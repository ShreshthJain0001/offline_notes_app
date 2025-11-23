import { View, Text, Button, StyleSheet, Image } from "react-native";

export default function ViewNoteScreen({ route, navigation }: any) {
  const { note } = route.params;

  return (
    <View style={{ padding: 10 }}>
      <Text style={styles.title}>{note.title}</Text>

      {note.imageUri ? (
        <Image source={{ uri: note.imageUri }} style={styles.image} />
      ) : null}

      <Text style={styles.content}>{note.content}</Text>

      <Button
        title="Edit"
        onPress={() => navigation.navigate("AddNote", { note })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  content: { fontSize: 16, marginTop: 20 },
  image: { width: "100%", height: 200, borderRadius: 10 },
});
