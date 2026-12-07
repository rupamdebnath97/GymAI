import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Colors } from "../../theme/colors";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>GOOD MORNING</Text>

          <Text style={styles.title}>Welcome to GymAI</Text>
        </View>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
      </View>

      {/* Daily summary */}
      <Text style={styles.sectionTitle}>Your Overview</Text>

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

      {/* Today's workout */}
      <Text style={styles.sectionTitle}>Today's Workout</Text>

      <View style={styles.workoutCard}>
        <Text style={styles.workoutTag}>PUSH A</Text>

        <Text style={styles.workoutTitle}>Chest, Shoulders & Triceps</Text>

        <Text style={styles.workoutDescription}>
          Your scheduled strength training session.
        </Text>

        <View style={styles.workoutFooter}>
          <Text style={styles.workoutInfo}>6 Exercises</Text>

          <Text style={styles.startText}>READY TO TRAIN</Text>
        </View>
      </View>

      {/* AI Coach */}
      <Text style={styles.sectionTitle}>AI Coach</Text>

      <View style={styles.aiCard}>
        <Text style={styles.aiTitle}>Your personal fitness assistant</Text>

        <Text style={styles.aiDescription}>
          Your training and nutrition insights will appear here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingTop: 65,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },

  greeting: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  title: {
    color: Colors.text,
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 7,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: Colors.primary,
    fontWeight: "bold",
  },

  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },

  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 30,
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
    fontSize: 25,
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
    marginBottom: 30,
  },

  workoutTag: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  workoutTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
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
    fontSize: 11,
  },

  aiCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  aiTitle: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: "bold",
  },

  aiDescription: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  },
});
