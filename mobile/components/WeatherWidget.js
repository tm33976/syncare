import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import * as Location from "expo-location";

export default function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return;

        const loc = await Location.getCurrentPositionAsync({});
        const lat = loc.coords.latitude;
        const lon = loc.coords.longitude;
        const API_KEY = "YOUR_OPENWEATHER_API_KEY"; 
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );
        const data = await res.json();
        setWeather({
          temp: data.main.temp,
          city: data.name,
          desc: data.weather[0].main,
        });
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  if (!weather) return <ActivityIndicator />;

  return (
    <View style={{ padding: 10, alignItems: "center" }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>
        {weather.city}: {weather.temp}°C — {weather.desc}
      </Text>
    </View>
  );
}
