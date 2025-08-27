import React, { useState } from "react";
import { SafeAreaView, Text, View, TouchableOpacity, StyleSheet } from "react-native";

const motivationalQuotes = [
  "Stay consistent, not perfect.",
  "A short walk is better than no walk.",
  "Small steps every day lead to big results.",
  "Your body deserves your attention.",
  "Breathe. Move. Smile."
];

const wellnessTips = [
  "Take a 5-minute stretch break.",
  "Sit up straight and check your posture.",
  "Drink a glass of water now.",
  "Walk around for 2 minutes.",
  "Take a deep breath and relax."
];

export default function App() {
  const [quote, setQuote] = useState(motivationalQuotes[0]);
  const [tip, setTip] = useState(wellnessTips[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    setQuote(motivationalQuotes[randomIndex]);
  };

  const getRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * wellnessTips.length);
    setTip(wellnessTips[randomIndex]);
  };

  const refreshContent = () => {
    getRandomQuote();
    getRandomTip();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🏋️ FitTrack Lite</Text>
        <Text style={styles.subtitle}>Your Pocket Fitness Buddy</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>✨ Daily Motivation</Text>
        <Text style={styles.content}>{quote}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>💡 Wellness Tip</Text>
        <Text style={styles.content}>{tip}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={refreshContent}>
        <Text style={styles.buttonText}>🔄 Refresh</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginVertical: 10,
    borderRadius: 16,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
});
