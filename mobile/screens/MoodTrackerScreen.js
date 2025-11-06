import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, TextInput, Button, Alert, ScrollView } from "react-native";
import { account, databases } from "../appwrite";
import { Query } from "appwrite";
import { LineChart } from "react-native-chart-kit";

const DATABASE_ID = "YOUR_DATABASE_ID";
const MOODS_COLLECTION_ID = "YOUR_MOODS_COLLECTION_ID";

const emojis = ["😢", "😕", "😐", "😊", "😁"];

export default function MoodTrackerScreen() {
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [moods, setMoods] = useState([]);

  const fetchMoods = async () => {
    try {
      const user = await account.get();
      const res = await databases.listDocuments(DATABASE_ID, MOODS_COLLECTION_ID, [
        Query.equal("userId", [user.$id]),
        Query.orderDesc("$createdAt"),
      ]);
      setMoods(res.documents);
    } catch (err) {
      console.log("Error fetching moods:", err.message);
    }
  };

  const saveMood = async () => {
    if (selected === null) return Alert.alert("Select your mood first!");
    try {
      const user = await account.get();
      await databases.createDocument(DATABASE_ID, MOODS_COLLECTION_ID, "unique()", {
        userId: user.$id,
        mood: selected + 1,
        note,
        date: new Date().toISOString(),
      });
      Alert.alert("Mood saved!");
      setNote("");
      fetchMoods();
    } catch (err) {
      Alert.alert("Error", err.message);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const data = moods.slice(0, 7).reverse(); 
  const chartData = {
    labels: data.map((_, i) => `D${i + 1}`),
    datasets: [{ data: data.map((m) => m.mood) }],
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>
        How are you feeling today?
      </Text>

      <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 20 }}>
        {emojis.map((emoji, index) => (
          <TouchableOpacity key={index} onPress={() => setSelected(index)}>
            <Text style={{ fontSize: 40, opacity: selected === index ? 1 : 0.4 }}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Add a quick note (optional)"
        value={note}
        onChangeText={setNote}
        style={{ borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 }}
      />
      <Button title="Save Mood" onPress={saveMood} />

      {data.length > 0 && (
        <>
          <Text style={{ fontSize: 20, marginTop: 20 }}>Your Mood Trend (Last 7 Days)</Text>
          <LineChart
            data={chartData}
            width={320}
            height={180}
            chartConfig={{
              backgroundColor: "#fff",
              color: () => "#22c55e",
              labelColor: () => "#888",
            }}
            bezier
          />
        </>
      )}
    </ScrollView>
  );
}
