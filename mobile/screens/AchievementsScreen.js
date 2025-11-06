import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { account, databases } from "../appwrite";
import { Query } from "appwrite";

const DATABASE_ID = "YOUR_DATABASE_ID";
const ACHIEVEMENTS_COLLECTION_ID = "YOUR_ACHIEVEMENTS_COLLECTION_ID";

export default function AchievementsScreen() {
  const [badges, setBadges] = useState([]);

  const fetchAchievements = async () => {
    try {
      const user = await account.get();
      const res = await databases.listDocuments(DATABASE_ID, ACHIEVEMENTS_COLLECTION_ID, [
        Query.equal("userId", [user.$id]),
      ]);
      setBadges(res.documents);
    } catch (err) {
      console.log("Error fetching achievements:", err.message);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  const renderBadge = ({ item }) => (
    <View
      style={{
        padding: 16,
        borderWidth: 1,
        borderRadius: 10,
        marginVertical: 8,
        backgroundColor: "#f0fdf4",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "600" }}>🏅 {item.title}</Text>
      <Text style={{ color: "#555" }}>{item.description}</Text>
      <Text style={{ fontSize: 12, color: "#888" }}>Earned: {item.earnedOn}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", textAlign: "center" }}>Your Achievements</Text>
      <FlatList data={badges} keyExtractor={(i) => i.$id} renderItem={renderBadge} />
      {badges.length === 0 && (
        <Text style={{ textAlign: "center", marginTop: 20, color: "#888" }}>
          No achievements yet — log more moods and goals to earn badges 🏆
        </Text>
      )}
    </View>
  );
}
