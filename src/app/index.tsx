import { StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import Button from "../components/Button";
import FeatureRow from "../components/FeatureRow";
import { Colors } from "../theme/colors";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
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

        {/* Button */}
        {/* <Button
          label="GET STARTED"
          onPress={() => router.push("/onboarding")}
        /> */}
        <Button
          label="VIEW WORKOUT LIST"
          onPress={() => router.push("/workout-list")}
        />

        <Text style={styles.footer}>YOUR TRAINING. YOUR DATA. YOUR AI.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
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

  footer: {
    color: Colors.secondaryText,
    fontSize: 10,
    textAlign: "center",
    letterSpacing: 2,
    marginTop: 24,
  },
});
