import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useState } from "react";

import ExerciseCard from "../components/ExerciseCard";
import { Colors } from "../theme/colors";
import type { Exercise } from "../types/exercise";

export default function WorkoutList() {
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

  const [newExercise, setNewExercise] = useState("");

  // Add a new exercise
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

  // Delete an exercise
  const removeExercise = (id: string) => {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id),
    );
  };

  // Increase exercise weight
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
      <Text style={styles.title}>Push A Workout</Text>

      <Text style={styles.subtitle}>Manage your exercises</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.addContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter exercise name"
              placeholderTextColor="#888888"
              value={newExercise}
              onChangeText={setNewExercise}
            />

            <Pressable style={styles.addButton} onPress={addExercise}>
              <Text style={styles.addButtonText}>+ ADD</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <ExerciseCard
            exercise={item}
            onDelete={removeExercise}
            onIncreaseWeight={increaseWeight}
          />
        )}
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
    fontSize: 15,
    marginTop: 8,
    marginBottom: 20,
  },

  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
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
});
