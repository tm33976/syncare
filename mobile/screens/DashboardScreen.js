import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Button } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { account, databases } from "../appwrite";
import { Query } from "appwrite";
import WeatherWidget from "../components/WeatherWidget";

const DATABASE_ID = "YOUR_DATABASE_ID";
const COLLECTION_ID = "YOUR_COLLECTION_ID";

export default function DashboardScreen({ navigation }) {
  const [logs, setLogs] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const me = await account.get();
        setUser(me);
        const res = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
          Query.equal("userId", [me.$id]),
        ]);
        setLogs(res.documents);
      } catch (e) {
        console.log(e);
      }
    };
    load();
  }, []);

  const sleep = logs.map((l) => l.sleep);
  const water = logs.map((l) => l.water);
  const steps = logs.map((l) => l.steps);

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <WeatherWidget />
      <Text style={{ fontSize: 22, fontWeight: "600", marginVertical: 10 }}>
        Hello {user?.name || "User"} 👋
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 6 }}>Sleep Pattern</Text>
      {sleep.length > 0 && (
        <LineChart
          data={{ labels: Array(sleep.length).fill(""), datasets: [{ data: sleep }] }}
          width={320}
          height={180}
          chartConfig={{
            backgroundColor: "#fff",
            color: () => "#3b82f6",
            labelColor: () => "#888",
          }}
          bezier
        />
      )}

      <Text style={{ fontSize: 18, marginTop: 20, marginBottom: 6 }}>Hydration</Text>
      {water.length > 0 && (
        <LineChart
          data={{ labels: Array(water.length).fill(""), datasets: [{ data: water }] }}
          width={320}
          height={180}
          chartConfig={{
            backgroundColor: "#fff",
            color: () => "#0ea5e9",
            labelColor: () => "#888",
          }}
          bezier
        />
      )}

      <Text style={{ fontSize: 18, marginTop: 20, marginBottom: 6 }}>Steps Count</Text>
      {steps.length > 0 && (
        <LineChart
          data={{ labels: Array(steps.length).fill(""), datasets: [{ data: steps }] }}
          width={320}
          height={180}
          chartConfig={{
            backgroundColor: "#fff",
            color: () => "#10b981",
            labelColor: () => "#888",
          }}
          bezier
        />
      )}

      <Button title="Add Log" onPress={() => navigation.navigate("LogEntry")} />
      <Button title="Reminders" onPress={() => navigation.navigate("Reminders")} />
    </ScrollView>
  );
}
