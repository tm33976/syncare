import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { account } from "../appwrite";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);

  const handleAuth = async () => {
    try {
      if (signup) {
        await account.create("unique()", email, password);
      }
      await account.createEmailPasswordSession(email, password);
      navigation.replace("Dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AavieCare</Text>
      <TextInput style={styles.input} placeholder="Email" onChangeText={setEmail} />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
      />
      <Button title={signup ? "Sign Up" : "Login"} onPress={handleAuth} />
      <Text style={styles.link} onPress={() => setSignup(!signup)}>
        {signup ? "Already have an account? Login" : "New user? Sign up"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 26, textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 6 },
  link: { color: "blue", marginTop: 10, textAlign: "center" },
});
