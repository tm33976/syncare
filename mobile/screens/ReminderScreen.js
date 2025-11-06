import React, { useState } from "react";
import { View, Text, Button, TextInput, FlatList } from "react-native";
import * as Notifications from "expo-notifications";

export default function ReminderScreen() {
  const [time, setTime] = useState("");
  const [label, setLabel] = useState("");
  const [reminders, setReminders] = useState([]);

  const schedule = async () => {
    if (!time) return alert("Enter time in minutes");
    const trigger = { seconds: parseInt(time) * 60 };
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "HealthCare Reminder",
        body: label || "Time to hydrate or relax 🌿",
      },
      trigger,
    });
    setReminders([...reminders, { time, label }]);
    setTime("");
    setLabel("");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Set a Smart Reminder</Text>
      <TextInput
        placeholder="Minutes from now"
        keyboardType="numeric"
        value={time}
        onChangeText={setTime}
        style={{ borderWidth: 1, marginBottom: 8, padding: 8, borderRadius: 6 }}
      />
      <TextInput
        placeholder="Reminder text"
        value={label}
        onChangeText={setLabel}
        style={{ borderWidth: 1, marginBottom: 8, padding: 8, borderRadius: 6 }}
      />
      <Button title="Schedule" onPress={schedule} />
      <FlatList
        data={reminders}
        keyExtractor={(i, idx) => idx.toString()}
        renderItem={({ item }) => (
          <Text style={{ marginTop: 8 }}>
            ⏰ {item.label || "Reminder"} in {item.time} min
          </Text>
        )}
      />
    </View>
  );
}
