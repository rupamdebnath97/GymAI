import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "../theme/colors";
import type { Exercise } from "../types/exercise";

// Define the props accepted by this component
type ExerciseCardProps = {
  exercise: Exercise;
  onDelete: (id: string) => void;
  onIncreaseWeight: (id: string) => void;
};

// Reusable ExerciseCard component
export default function ExerciseCard({
  exercise,
  onDelete,
  onIncreaseWeight,
}: ExerciseCardProps) {
  return (
    <View style={styles.exerciseCard}>
      <View style={styles.exerciseInfo}>
        <Text style={styles.exerciseName}>{exercise.name}</Text>

        <Text style={styles.exerciseDetails}>
          {exercise.sets} sets × {exercise.reps} reps
        </Text>

        <Text style={styles.muscle}>{exercise.muscle}</Text>

        <Text style={styles.weight}>Weight: {exercise.weight} kg</Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.updateButton}
          onPress={() => onIncreaseWeight(exercise.id)}
        >
          <Text style={styles.actionText}>+2.5 kg</Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete(exercise.id)}
        >
          <Text style={styles.deleteText}>DELETE</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  exerciseCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  exerciseInfo: {
    marginBottom: 15,
  },

  exerciseName: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  exerciseDetails: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 7,
  },

  muscle: {
    color: Colors.primary,
    fontSize: 12,
    marginTop: 5,
  },

  weight: {
    color: Colors.text,
    fontSize: 14,
    marginTop: 8,
  },

  actions: {
    flexDirection: "row",
    gap: 10,
  },

  updateButton: {
    backgroundColor: "#26351E",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "#3A2020",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    alignItems: "center",
  },

  actionText: {
    color: Colors.primary,
    fontWeight: "bold",
  },

  deleteText: {
    color: "#FF6464",
    fontWeight: "bold",
  },
});
