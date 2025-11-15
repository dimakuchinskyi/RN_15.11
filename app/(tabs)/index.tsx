import React, {useState} from "react";
import {View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity} from "react-native";

interface MovieItem {
  id: string;
  title: string;
  description: string;
  type: "movie" | "series";
}

export default function HomeScreen() {

  const [movies, setMovies] = useState<MovieItem[]>([]);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"movie" | "series">("movie");

  const addMovie = () => {
    if (title.trim() === "" || description.trim() === "") {
      alert("Заповніть всі поля!");
      return;
    }

    const newMovie: MovieItem = {
      id: Date.now().toString(),
      title: title,
      description: description,
      type: type,
    };

    setMovies([...movies, newMovie]);

    setTitle("");
    setDescription("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Моя колекція 🎬📺</Text>

      <Text style={styles.counter}>Всього: {movies.length}</Text>
      <TextInput
        style={styles.input}
        placeholder="Назва серіалу/фільму"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Короткий опис (1-2 речення)"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.typeContainer}>
        <TouchableOpacity
          style={[styles.typeButton, type === "movie" && styles.typeButtonActive]}
          onPress={() => setType("movie")}
        >
          <Text style={styles.typeText}>🎬 Фільм</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeButton, type === "series" && styles.typeButtonActive]}
          onPress={() => setType("series")}
        >
          <Text style={styles.typeText}>📺 Серіал</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={addMovie}>
        <Text style={styles.addButtonText}>Додати</Text>
      </TouchableOpacity>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {item.type === "movie" ? "🎬" : "📺"} {item.title}
            </Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </View>
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 10,
    color: "#333",
  },
  counter: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  typeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  typeButton: {
    flex: 1,
    padding: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: "center",
  },
  typeButtonActive: {
    backgroundColor: "#1a73e8",
    borderColor: "#1a73e8",
  },
  typeText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#1a73e8",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  list: {
    flex: 1,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  cardDescription: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
});
