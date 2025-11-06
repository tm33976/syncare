import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, Image, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { account, databases, storage } from "../appwrite";
import { ID, Query } from "appwrite";

const DATABASE_ID = "YOUR_DATABASE_ID";
const FEED_COLLECTION_ID = "YOUR_FEED_COLLECTION_ID";
const BUCKET_ID = "YOUR_BUCKET_ID"; 

export default function CommunityFeedScreen() {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!result.canceled) setImage(result.assets[0]);
  };

  const fetchPosts = async () => {
    try {
      const res = await databases.listDocuments(DATABASE_ID, FEED_COLLECTION_ID, [
        Query.orderDesc("createdAt"),
      ]);
      setPosts(res.documents);
    } catch (err) {
      console.log("Error fetching posts:", err.message);
    }
  };

  const post = async () => {
    if (!content.trim()) return alert("Write something!");
    try {
      const user = await account.get();
      let imageUrl = "";

      if (image) {
        const file = await fetch(image.uri);
        const blob = await file.blob();
        const upload = await storage.createFile(BUCKET_ID, ID.unique(), blob);
        imageUrl = `https://cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${upload.$id}/view?project=${process.env.EXPO_PUBLIC_PROJECT_ID}`;
      }

      await databases.createDocument(DATABASE_ID, FEED_COLLECTION_ID, ID.unique(), {
        userId: user.$id,
        username: user.name,
        content,
        imageUrl,
        createdAt: new Date().toISOString(),
      });

      setContent("");
      setImage(null);
      fetchPosts();
    } catch (err) {
      alert("Error posting: " + err.message);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const renderPost = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.username}>@{item.username}</Text>
      <Text>{item.content}</Text>
      {item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.image} />}
      <Text style={styles.date}>{new Date(item.createdAt).toDateString()}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Share your thoughts..."
        value={content}
        onChangeText={setContent}
        style={styles.input}
      />
      <Button title="Pick Image" onPress={pickImage} />
      <Button title="Post" onPress={post} />

      <FlatList data={posts} keyExtractor={(i) => i.$id} renderItem={renderPost} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginVertical: 10 },
  card: { marginBottom: 16, padding: 10, backgroundColor: "#f3f4f6", borderRadius: 10 },
  username: { fontWeight: "bold", marginBottom: 5 },
  date: { fontSize: 12, color: "#888" },
  image: { width: "100%", height: 200, borderRadius: 8, marginTop: 8 },
});
