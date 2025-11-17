import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  Image,
  Pressable,
} from "react-native";

interface Song {
  id: string;
  title: string;
  artist: string;
  cover: string;
  description: string;
}

export default function Playlist() {
  const [songs, setSongs] = useState<Song[]>([
    {
      id: "1",
      title: "Blinding Lights",
      artist: "The Weeknd",
      cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      description: "Синт-поп хіт з альбому After Hours (2020)",
    },
    {
      id: "2",
      title: "Shape of You",
      artist: "Ed Sheeran",
      cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
      description: "Поп-хіт з альбому ÷ (2017)",
    },
    {
      id: "3",
      title: "Levitating",
      artist: "Dua Lipa",
      cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop",
      description: "Диско-поп з альбому Future Nostalgia (2020)",
    },
  ]);


  const [newTitle, setNewTitle] = useState("");
  const [newArtist, setNewArtist] = useState("");
  const [newCover, setNewCover] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);

  const addSong = () => {
    if (newTitle.trim() === "" || newArtist.trim() === "") {
      alert("Введіть назву та виконавця!");
      return;
    }

    const newSong: Song = {
      id: Date.now().toString(),
      title: newTitle,
      artist: newArtist,
      cover: newCover || "https://via.placeholder.com/150",
      description: newDescription || "Без опису",
    };

    setSongs([...songs, newSong]);

    setNewTitle("");
    setNewArtist("");
    setNewCover("");
    setNewDescription("");
  };

  const openModal = (song: Song) => {
    setSelectedSong(song);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedSong(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎵 My Playlist</Text>

      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.songCard}
            onPress={() => openModal(item)}
          >
            <Image
              source={{ uri: item.cover }}
              style={styles.cover}
            />

            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{item.title}</Text>
              <Text style={styles.songArtist}>{item.artist}</Text>
            </View>
          </Pressable>
        )}
        style={styles.list}
      />

      <View style={styles.addSection}>
        <Text style={styles.addHeader}>Додати нову пісню</Text>

        <TextInput
          style={styles.input}
          placeholder="Назва пісні *"
          value={newTitle}
          onChangeText={setNewTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Виконавець *"
          value={newArtist}
          onChangeText={setNewArtist}
        />

        <TextInput
          style={styles.input}
          placeholder="URL обкладинки (необов'язково)"
          value={newCover}
          onChangeText={setNewCover}
        />
        <TextInput
          style={styles.input}
          placeholder="Опис (необов'язково)"
          value={newDescription}
          onChangeText={setNewDescription}
          multiline
        />

        <TouchableOpacity style={styles.addButton} onPress={addSong}>
          <Text style={styles.addButtonText}>Add Song</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={closeModal}
        >
          <Pressable
            style={styles.modalContent}
            onPress={(e) => e.stopPropagation()}
          >
            {selectedSong && (
              <>
                <Image
                  source={{ uri: selectedSong.cover }}
                  style={styles.modalCover}
                />
                <Text style={styles.modalTitle}>{selectedSong.title}</Text>
                <Text style={styles.modalArtist}>{selectedSong.artist}</Text>
                <Text style={styles.modalDescription}>
                  {selectedSong.description}
                </Text>
                <TouchableOpacity 
                  style={styles.closeButton} 
                  onPress={closeModal}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },

  header: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
    color: "#333",
  },

  list: {
    flex: 1,
    marginBottom: 20,
  },

  songCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cover: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },

  songInfo: {
    flex: 1,
    justifyContent: "center",
  },

  songTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },

  songArtist: {
    fontSize: 14,
    color: "#666",
  },

  addSection: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  addHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },

  input: {
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },

  addButton: {
    backgroundColor: "#1a73e8",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    width: "85%",
    maxWidth: 400,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },

  modalCover: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },

  modalArtist: {
    fontSize: 18,
    color: "#666",
    marginBottom: 15,
  },

  modalDescription: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 20,
  },

  closeButton: {
    backgroundColor: "#1a73e8",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },

  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});