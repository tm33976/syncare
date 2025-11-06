import React, { useState, useEffect } from "react";
import { View, Button, Image, Alert, Text, StyleSheet, ActivityIndicator } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { storage, account, databases } from "../appwrite";
import { useTheme } from "../context/ThemeContext"; 
import { ID } from "appwrite";

const BUCKET_ID = "YOUR_BUCKET_ID";
const DATABASE_ID = "YOUR_DATABASE_ID";
const PROJECT_ID = "YOUR_PROJECT_ID"; 
const USERS_COLLECTION_ID = "YOUR_COLLECTION_ID"; 

export default function ProfileScreen() {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isDark, toggleTheme } = useTheme();

  // Fetch current profile info
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = await account.get();
        const doc = await databases.getDocument(DATABASE_ID, USERS_COLLECTION_ID, user.$id);
        if (doc?.avatar) setImageUrl(doc.avatar);
      } catch (err) {
        console.log("Profile fetch error:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const pickImage = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (res.canceled) return;

      const user = await account.get();
      const file = await fetch(res.assets[0].uri);
      const blob = await file.blob();

      const uploaded = await storage.createFile(BUCKET_ID, ID.unique(), blob);
      const previewUrl = `https://cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${uploaded.$id}/view?project=${PROJECT_ID}`;

      await databases.updateDocument(DATABASE_ID, USERS_COLLECTION_ID, user.$id, {
        avatar: previewUrl,
      });

      setImageUrl(previewUrl);
      Alert.alert("✅ Success", "Profile picture updated successfully!");
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#111" : "#fff" },
      ]}
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.avatar}
        />
      ) : (
        <View style={[styles.avatarPlaceholder, { backgroundColor: isDark ? "#333" : "#ddd" }]}>
          <Text style={{ fontSize: 32 }}>👤</Text>
        </View>
      )}

      <Text style={[styles.text, { color: isDark ? "#fff" : "#000" }]}>Your Profile</Text>

      <Button title="Upload Profile Picture" onPress={pickImage} />

      <View style={{ marginTop: 20 }}>
        <Button
          title={isDark ? "Switch to Light Mode 🌞" : "Switch to Dark Mode 🌙"}
          onPress={toggleTheme}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: "#3b82f6",
    marginBottom: 20,
  },
  avatarPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  text: { fontSize: 22, fontWeight: "600", marginBottom: 10 },
});
