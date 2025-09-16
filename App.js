// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
// import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Feather } from "@expo/vector-icons";

export default function App() {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const startEditing = (id, name) => {
    setEditingId(id);
    setEditingText(name);
  };

  const saveEdit = (id) => {
    setList(list.map((g) => (g.id === id ? { ...g, name: editingText } : g)));
    setEditingId(null);
    setEditingText("");
  };

  const addItem = () => {
    if (item.trim().length === 0) return;
    setList([...list, { id: Date.now().toString(), name: item }]);
    setItem("");
  };

  const removeItem = (id) => {
    setList(list.filter((g) => g.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: "#ccffebff" }]}>To-Do List!</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { fontStyle: "italic" }]}
          placeholder="Add A Task"
          placeholderTextColor="#c2e7e78f"
          value={item}
          onChangeText={setItem}
        />
        <Button title="Add" onPress={addItem} color={"#ccffcc"} />
      </View>
      <FlatList
        data={list}
        keyExtractor={(g) => g.id}
        renderItem={({ item }) => {
          return (
            <View style={styles.itemRow}>
              {editingId === item.id ? (
                <TextInput
                  style={styles.input}
                  value={editingText}
                  onChangeText={setEditingText}
                  onSubmitEditing={() => saveEdit(item.id)}
                  autoFocus
                />
              ) : (
                <Text style={styles.itemText}>{item.name}</Text>
              )}
              <View style={{ flexDirection: "row" }}>
                {editingId === item.id ? (
                  <Pressable onPress={() => saveEdit(item.id)}>
                    <Feather
                      name="save"
                      size={22}
                      color="green"
                      style={styles.save}
                    />
                  </Pressable>
                ) : (
                  <Pressable onPress={() => startEditing(item.id, item.name)}>
                    <Feather
                      name="edit"
                      size={22}
                      color="#1e90ff"
                      style={styles.edit}
                    />
                  </Pressable>
                )}
                <Pressable onPress={() => removeItem(item.id)}>
                  <Feather
                    name="trash-2"
                    size={22}
                    color="crimson"
                    style={styles.deleteButton}
                  />
                </Pressable>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2F4F4F",
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    border: "none",
    padding: 8,
    marginRight: 10,
    borderRadius: 5,
    backgroundColor: "#223a3aff",
    color: "#fff",
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#ccffebb6",
    borderRadius: 100,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  itemText: {
    fontSize: 16,
  },
  deleteButton: {
    fontSize: 18,
    color: "red",
  },
  edit: {
    marginRight: 20,
    fontSize: 18,
    color: "blue",
  },
  save: {
    marginRight: 20,
    fontSize: 18,
    color: "green",
  },
});
