import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function BMIScreen() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (!w || !h) return alert("Enter valid numbers!");

    const result = w / (h * h);
    setBmi(result.toFixed(1));

    if (result < 18.5) setStatus("Underweight 😟");
    else if (result < 24.9) setStatus("Normal 😊");
    else if (result < 29.9) setStatus("Overweight ⚠️");
    else setStatus("Obese 🚨");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>
      <TextInput
        placeholder="Weight (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
        style={styles.input}
      />
      <TextInput
        placeholder="Height (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
        style={styles.input}
      />
      <Button title="Calculate BMI" onPress={calculateBMI} />
      {bmi && (
        <View style={{ marginTop: 20 }}>
          <Text style={styles.result}>BMI: {bmi}</Text>
          <Text style={styles.status}>{status}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginVertical: 8 },
  result: { fontSize: 24, fontWeight: "bold", textAlign: "center" },
  status: { fontSize: 18, textAlign: "center", marginTop: 5 },
});
