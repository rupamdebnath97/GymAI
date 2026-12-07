import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";

import { Colors } from "../theme/colors";
import type { WorkoutSet } from "../types/exercise";

export default function WorkoutSession() {
  // Current exercise information
  const exerciseName = "Bench Press";
  const muscleGroup = "Chest";

  // Set data
  const [sets, setSets] = useState<WorkoutSet[]>([
    {
      id: "1",
      setNumber: 1,
      weight: 60,
      reps: 10,
      completed: true,
    },
    {
      id: "2",
      setNumber: 2,
      weight: 60,
      reps: 8,
      completed: true,
    },
    {
      id: "3",
      setNumber: 3,
      weight: 60,
      reps: 8,
      completed: false,
    },
  ]);

  // Input states
  const [weightInput, setWeightInput] = useState("60");
  const [repsInput, setRepsInput] = useState("10");

  // Add a new set
  const addSet = () => {
    const weight = Number(weightInput);
    const reps = Number(repsInput);

    if (
      !Number.isFinite(weight) ||
      weight <= 0 ||
      !Number.isInteger(reps) ||
      reps <= 0
    ) {
      return;
    }

    const newSet: WorkoutSet = {
      id: Date.now().toString(),
      setNumber: sets.length + 1,
      weight: weight,
      reps: reps,
      completed: false,
    };

    setSets((currentSets) => [...currentSets, newSet]);
  };

  // Mark a set as completed or pending
  const toggleSet = (id: string) => {
    setSets((currentSets) =>
      currentSets.map((set) =>
        set.id === id
          ? {
              ...set,
              completed: !set.completed,
            }
          : set,
      ),
    );
  };

  // Calculate completed sets
  const completedSets = sets.filter((set) => set.completed);

  // Calculate total repetitions
  const totalReps = completedSets.reduce((total, set) => total + set.reps, 0);

  // Calculate training volume
  const totalVolume = completedSets.reduce(
    (total, set) => total + set.weight * set.reps,
    0,
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Back button */}
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← BACK</Text>
      </Pressable>

      {/* Exercise heading */}
      <Text style={styles.muscle}>{muscleGroup.toUpperCase()}</Text>

      <Text style={styles.title}>{exerciseName}</Text>

      <Text style={styles.subtitle}>Record your workout sets</Text>

      {/* Summary */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>
            {completedSets.length}/{sets.length}
          </Text>
          <Text style={styles.summaryLabel}>Completed Sets</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{totalReps}</Text>
          <Text style={styles.summaryLabel}>Total Reps</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>
            {totalVolume.toLocaleString("en-IN")}
          </Text>
          <Text style={styles.summaryLabel}>Volume (kg)</Text>
        </View>
      </View>

      {/* Set list */}
      <Text style={styles.sectionTitle}>Your Sets</Text>

      {sets.map((set) => (
        <View key={set.id} style={styles.setCard}>
          <View style={styles.setInfo}>
            <Text style={styles.setNumber}>SET {set.setNumber}</Text>

            <Text style={styles.setDetails}>
              {set.weight} kg × {set.reps} reps
            </Text>
          </View>

          <Pressable
            style={[
              styles.completeButton,
              set.completed && styles.completedButton,
            ]}
            onPress={() => toggleSet(set.id)}
          >
            <Text
              style={[
                styles.completeText,
                set.completed && styles.completedText,
              ]}
            >
              {set.completed ? "COMPLETED" : "MARK DONE"}
            </Text>
          </Pressable>
        </View>
      ))}

      {/* Add new set */}
      <Text style={styles.sectionTitle}>Add New Set</Text>

      <View style={styles.inputRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Weight (kg)</Text>

          <TextInput
            style={styles.input}
            value={weightInput}
            onChangeText={setWeightInput}
            keyboardType="decimal-pad"
            placeholder="60"
            placeholderTextColor="#888888"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Reps</Text>

          <TextInput
            style={styles.input}
            value={repsInput}
            onChangeText={setRepsInput}
            keyboardType="number-pad"
            placeholder="10"
            placeholderTextColor="#888888"
          />
        </View>
      </View>

      <Pressable style={styles.addButton} onPress={addSet}>
        <Text style={styles.addButtonText}>+ ADD SET</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  backButton: {
    marginBottom: 25,
  },

  backText: {
    color: Colors.primary,
    fontWeight: "bold",
  },

  muscle: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  title: {
    color: Colors.text,
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 8,
  },

  subtitle: {
    color: Colors.secondaryText,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },

  summaryContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 30,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  summaryValue: {
    color: Colors.primary,
    fontSize: 20,
    fontWeight: "bold",
  },

  summaryLabel: {
    color: Colors.secondaryText,
    fontSize: 10,
    marginTop: 6,
  },

  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
  },

  setCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  setInfo: {
    flex: 1,
  },

  setNumber: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: "bold",
  },

  setDetails: {
    color: Colors.text,
    fontSize: 15,
    marginTop: 6,
  },

  completeButton: {
    backgroundColor: "#26351E",
    padding: 10,
    borderRadius: 8,
  },

  completedButton: {
    backgroundColor: Colors.primary,
  },

  completeText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: "bold",
  },

  completedText: {
    color: Colors.background,
  },

  inputRow: {
    flexDirection: "row",
    gap: 12,
  },

  inputGroup: {
    flex: 1,
  },

  label: {
    color: Colors.secondaryText,
    fontSize: 12,
    marginBottom: 8,
  },

  input: {
    backgroundColor: Colors.surface,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },

  addButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 18,
  },

  addButtonText: {
    color: Colors.background,
    fontWeight: "bold",
  },
});
