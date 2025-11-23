import { TouchableOpacity, Text, View, Image, StyleSheet } from "react-native";

export default function NoteItem({ note, onPress }: any) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{note.title}</Text>
        <Text numberOfLines={2} style={styles.preview}>
          {note.content}
        </Text>
      </View>

      {note.imageUri ? (
        <Image source={{ uri: note.imageUri }} style={styles.thumb} />
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginVertical: 5,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  preview: { fontSize: 14, marginTop: 4 },
  thumb: { width: 50, height: 50, borderRadius: 8 },
});
