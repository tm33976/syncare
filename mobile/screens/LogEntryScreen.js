import React, { useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet } from "react-native";
import { databases, account } from "../appwrite";

const DATABASE_ID = "YOUR_DB_ID";
const COLLECTION_ID = "YOUR_COLLECTION_ID";

export default function LogEntryScreen({ navigation }) {
  const [sleep, setSleep] = useState("");
  const [water, setWater] = useState("");
  const [steps, setSteps] = useState("");
  const [mood, setMood] = useState("");

  const submit = async () => {
    if (!sleep || !water || !steps || !mood) return Alert.alert("Fill all fields");

    try {
      const user = await account.get();
      await databases.createDocument(DATABASE_ID, COLLECTION_ID, "unique()", {
        sleep: Number(sleep),
        water: Number(water),
        steps: Number(steps),
        mood: Number(mood),
        userId: user.$id,
        date: new Date().toISOString(),
      });
      Alert.alert("Saved!", "Your log has been recorded.");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Sleep (hrs)" onChangeText={setSleep} />
      <TextInput style={styles.input} placeholder="Water (L)" onChangeText={setWater} />
      <TextInput style={styles.input} placeholder="Steps" onChangeText={setSteps} />
      <TextInput style={styles.input} placeholder="Mood (1-5)" onChangeText={setMood} />
      <Button title="Save Log" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 6 },
});
