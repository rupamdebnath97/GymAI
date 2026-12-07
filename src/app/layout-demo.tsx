import { StyleSheet, Text, View } from "react-native";

import { Colors } from "../theme/colors";

export default function LayoutDemo() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>GOOD MORNING</Text>

          <Text style={styles.title}>GymAI Dashboard</Text>
        </View>

        <View style={styles.profile}>
          <Text style={styles.profileText}>JD</Text>
        </View>
      </View>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Workouts</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statValue}>63 kg</Text>
          <Text style={styles.statLabel}>Body Weight</Text>
        </View>
      </View>

      {/* Workout section */}
      <View style={styles.workoutCard}>
        <Text style={styles.workoutTitle}>Today's Workout</Text>

        <Text style={styles.workoutDescription}>
          Push A · Chest, Shoulders and Triceps
        </Text>

        <View style={styles.workoutFooter}>
          <Text style={styles.workoutInfo}>6 Exercises</Text>

          <Text style={styles.startText}>START →</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 65,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  greeting: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  title: {
    color: Colors.text,
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 6,
  },

  profile: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  profileText: {
    color: Colors.primary,
    fontWeight: "bold",
  },

  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  statValue: {
    color: Colors.primary,
    fontSize: 24,
    fontWeight: "bold",
  },

  statLabel: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginTop: 6,
  },

  workoutCard: {
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  workoutTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
  },

  workoutDescription: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 8,
  },

  workoutFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
  },

  workoutInfo: {
    color: Colors.secondaryText,
    fontSize: 12,
  },

  startText: {
    color: Colors.primary,
    fontWeight: "bold",
  },
});
