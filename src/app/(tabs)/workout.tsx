import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { router } from "expo-router";

import { useState } from "react";

import ExerciseCard from "../../components/ExerciseCard";
import { Colors } from "../../theme/colors";
import type { Exercise } from "../../types/exercise";

export default function WorkoutScreen() {
  // Exercise data
  const [exercises, setExercises] = useState<Exercise[]>([
    {
      id: "1",
      name: "Bench Press",
      sets: 3,
      reps: 10,
      weight: 60,
      muscle: "Chest",
    },
    {
      id: "2",
      name: "Incline Dumbbell Press",
      sets: 3,
      reps: 12,
      weight: 20,
      muscle: "Chest",
    },
    {
      id: "3",
      name: "Shoulder Press",
      sets: 3,
      reps: 10,
      weight: 15,
      muscle: "Shoulders",
    },
  ]);

  // Input state
  const [newExercise, setNewExercise] = useState("");

  // Add exercise
  const addExercise = () => {
    if (!newExercise.trim()) {
      return;
    }

    const newItem: Exercise = {
      id: Date.now().toString(),
      name: newExercise.trim(),
      sets: 3,
      reps: 10,
      weight: 0,
      muscle: "Custom",
    };

    setExercises((currentExercises) => [...currentExercises, newItem]);

    setNewExercise("");
  };

  // Delete exercise
  const removeExercise = (id: string) => {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id),
    );
  };

  // Increase weight
  const increaseWeight = (id: string) => {
    setExercises((currentExercises) =>
      currentExercises.map((exercise) =>
        exercise.id === id
          ? {
              ...exercise,
              weight: exercise.weight + 2.5,
            }
          : exercise,
      ),
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Workouts</Text>

      <Text style={styles.subtitle}>Manage your training exercises</Text>
      <Pressable
        style={styles.startButton}
        onPress={() => router.push("/workout-session")}
      >
        <Text style={styles.startButtonText}>START WORKOUT →</Text>
      </Pressable>
      <Pressable
        style={styles.startButton}
        onPress={() => router.push("/workout-timer")}
      >
        <Text style={styles.startButtonText}>OPEN TIMER DEMO</Text>
      </Pressable>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        // Add exercise input
        ListHeaderComponent={
          <View style={styles.addContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter exercise name"
              placeholderTextColor="#888888"
              value={newExercise}
              onChangeText={setNewExercise}
              returnKeyType="done"
              onSubmitEditing={addExercise}
            />

            <Pressable style={styles.addButton} onPress={addExercise}>
              <Text style={styles.addButtonText}>+ ADD EXERCISE</Text>
            </Pressable>
          </View>
        }
        // Display exercise cards
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onDelete={removeExercise}
            onIncreaseWeight={increaseWeight}
          />
        )}
        // Display when list is empty
        ListEmptyComponent={
          <Text style={styles.emptyText}>No exercises added yet.</Text>
        }
        contentContainerStyle={styles.listContent}
      />

      <Text style={styles.footer}>Total exercises: {exercises.length}</Text>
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

  title: {
    color: Colors.primary,
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    color: Colors.secondaryText,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 20,
  },

  addContainer: {
    marginBottom: 20,
  },

  input: {
    backgroundColor: Colors.surface,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
  },

  addButton: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  addButtonText: {
    color: Colors.background,
    fontWeight: "bold",
  },

  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },

  emptyText: {
    color: Colors.secondaryText,
    textAlign: "center",
    marginTop: 30,
  },

  footer: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: "bold",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  startButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  startButtonText: {
    color: Colors.background,
    fontWeight: "bold",
    fontSize: 14,
  },
});
