import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useState } from "react";
import { Colors } from "../theme/colors";

export default function WorkoutList() {
  // 1. Store workout exercises in state
  const [exercises, setExercises] = useState([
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

  // 2. Store the new exercise name
  const [newExercise, setNewExercise] = useState("");

  // 3. Add a new exercise
  const addExercise = () => {
    if (!newExercise.trim()) {
      return;
    }

    const newItem = {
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

  // 4. Remove an exercise
  const removeExercise = (id: string) => {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id),
    );
  };

  // 5. Increase exercise weight
  const increaseWeight = (id: string) => {
    setExercises((currentExercises) =>
      currentExercises.map((exercise) =>
        exercise.id === id
          ? { ...exercise, weight: exercise.weight + 2.5 }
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
          <View style={styles.exerciseCard}>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{item.name}</Text>

              <Text style={styles.exerciseDetails}>
                {item.sets} sets × {item.reps} reps
              </Text>

              <Text style={styles.muscle}>{item.muscle}</Text>

              <Text style={styles.weight}>Weight: {item.weight} kg</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                style={styles.updateButton}
                onPress={() => increaseWeight(item.id)}
              >
                <Text style={styles.actionText}>+2.5 kg</Text>
              </Pressable>

              <Pressable
                style={styles.deleteButton}
                onPress={() => removeExercise(item.id)}
              >
                <Text style={styles.deleteText}>DELETE</Text>
              </Pressable>
            </View>
          </View>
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
