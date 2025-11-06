import React, { useEffect, useState } from "react";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { ActivityIndicator, View, useColorScheme } from "react-native";
import * as Notifications from "expo-notifications";
import * as Location from "expo-location";
import { account } from "./appwrite";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";
import LogEntryScreen from "./screens/LogEntryScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ReminderScreen from "./screens/ReminderScreen";
import MoodTrackerScreen from "./screens/MoodTrackerScreen";
import AchievementsScreen from "./screens/AchievementsScreen";
import BMIScreen from "./screens/BMIScreen";
import CommunityFeedScreen from "./screens/CommunityFeedScreen";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

const Stack = createStackNavigator();

function AppNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();
  const { isDark } = useTheme();

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  useEffect(() => {
    const init = async () => {
      try {
        await Notifications.requestPermissionsAsync();
        await Location.requestForegroundPermissionsAsync();
      } catch (err) {
        console.warn("⚠️ Permission error:", err.message);
      }

      try {
        const res = await account.get();
        setUser(res);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }

      try {
        const res = await account.createAnonymousSession();
        console.log(" Appwrite connected successfully:", res);
      } catch (err) {
        console.error(" Appwrite connection failed:", err.message);
      }
    };

    init();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={isDark || colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerStyle: { borderBottomWidth: 0 } }}>
        {user ? (
          <>
            <Stack.Screen
              name="Dashboard"
              component={DashboardScreen}
              options={{ title: "Dashboard" }}
            />
            <Stack.Screen
              name="LogEntry"
              component={LogEntryScreen}
              options={{ title: "Add Health Log" }}
            />
            <Stack.Screen
              name="Profile"
              component={ProfileScreen}
              options={{ title: "Profile" }}
            />
            <Stack.Screen
              name="Reminders"
              component={ReminderScreen}
              options={{ title: "Reminders" }}
            />
            <Stack.Screen
              name="MoodTracker"
              component={MoodTrackerScreen}
              options={{ title: "Mood Tracker" }}
            />
            <Stack.Screen
              name="Achievements"
              component={AchievementsScreen}
              options={{ title: "Achievements" }}
            />
            <Stack.Screen
              name="BMI"
              component={BMIScreen}
              options={{ title: "BMI Calculator" }}
            />
            <Stack.Screen
              name="CommunityFeed"
              component={CommunityFeedScreen}
              options={{ title: "Community Feed" }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ title: "Login / Signup" }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}
