import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";

import Button from "../components/Button";
import FeatureRow from "../components/FeatureRow";
import { Colors } from "../theme/colors";

export default function Index() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* App Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>GYM</Text>
        <Text style={styles.logoAccent}>AI</Text>
      </View>

      {/* Heading */}
      <Text style={styles.heading}>
        Train smarter.
        {"\n"}
        Get stronger.
      </Text>

      <Text style={styles.subtitle}>
        Your personal fitness companion powered by your training data and
        on-device AI.
      </Text>

      {/* Features */}
      <View style={styles.features}>
        <FeatureRow
          icon="🏋️"
          title="Smart Workout Tracking"
          description="Track sets, reps, weights and progress."
        />

        <FeatureRow
          icon="🥗"
          title="Nutrition Tracking"
          description="Monitor calories and daily macros."
        />

        <FeatureRow
          icon="🧠"
          title="Offline AI Coach"
          description="Get personalized insights on your phone."
        />
      </View>

      {/* Main Button */}
      <Button
        label="VIEW WORKOUT LIST"
        onPress={() => router.push("/workout-list")}
      />

      {/* Layout Demo */}
      <Pressable
        onPress={() => router.push("/layout-demo")}
        style={styles.demoButton}
      >
        <Text style={styles.demoButtonText}>OPEN LAYOUT DEMO</Text>
      </Pressable>

      {/* Input Demo */}
      <Pressable
        onPress={() => router.push("/input-demo")}
        style={styles.demoButton}
      >
        <Text style={styles.demoButtonText}>OPEN INPUT DEMO</Text>
      </Pressable>

      {/* Navigation Demo */}
      <Pressable
        onPress={() => router.push("/navigation-demo")}
        style={styles.demoButton}
      >
        <Text style={styles.demoButtonText}>OPEN NAVIGATION DEMO</Text>
      </Pressable>

      {/* GymAI Dashboard */}
      <Pressable
        onPress={() => router.replace("/(tabs)")}
        style={styles.demoButton}
      >
        <Text style={styles.dashboardButtonText}>OPEN GYMAI DASHBOARD</Text>
      </Pressable>

      {/* Database Demo */}
      <Pressable
        onPress={() => router.push("/database-demo")}
        style={styles.demoButton}
      >
        <Text style={styles.demoButtonText}>OPEN DATABASE DEMO</Text>
      </Pressable>

      {/* Footer */}
      <Text style={styles.footer}>YOUR TRAINING. YOUR DATA. YOUR AI.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 40,
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 36,
  },

  logoText: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 2,
  },

  logoAccent: {
    color: Colors.primary,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 2,
  },

  heading: {
    color: Colors.text,
    fontSize: 40,
    fontWeight: "900",
    lineHeight: 46,
  },

  subtitle: {
    color: Colors.secondaryText,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 16,
    marginBottom: 36,
  },

  features: {
    marginBottom: 20,
  },

  demoButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
  },

  demoButtonText: {
    color: Colors.background,
    textAlign: "center",
    fontSize: 13,
    fontWeight: "600",
  },

  dashboardButtonText: {
    color: Colors.background,
    textAlign: "center",
    fontWeight: "900",
    fontSize: 13,
  },

  footer: {
    color: Colors.secondaryText,
    fontSize: 10,
    textAlign: "center",
    letterSpacing: 2,
    marginTop: 24,
  },
});
