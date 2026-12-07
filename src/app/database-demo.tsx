import {
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";

import type { Exercise } from "../types/exercise";

import {
    addExercise,
    deleteExercise,
    getExerciseCount,
    getExercises,
    updateExerciseWeight,
} from "../database/exerciseDatabase";

export default function DatabaseDemo() {
  // Get the database connection
  const db = useSQLiteContext();

  // Store the exercise list
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseCount, setExerciseCount] = useState(0);

  // Store values entered by the user
  const [name, setName] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("10");
  const [weight, setWeight] = useState("20");
  const [muscle, setMuscle] = useState("Chest");

  // Load exercises from SQLite
  async function loadExercises() {
    try {
      const data = await getExercises(db);
      setExercises(data);

      const total = await getExerciseCount(db);
      setExerciseCount(total);
    } catch (error) {
      console.error("Error loading exercises:", error);
    }
  }

  // Load exercises when the screen opens
  useEffect(() => {
    loadExercises();
  }, []);

  // Add a new exercise
  async function handleAddExercise() {
    if (!name.trim() || !muscle.trim()) {
      Alert.alert("Missing information", "Enter exercise and muscle names.");
      return;
    }

    const setsNumber = Number(sets);
    const repsNumber = Number(reps);
    const weightNumber = Number(weight);

    if (
      !Number.isInteger(setsNumber) ||
      !Number.isInteger(repsNumber) ||
      !Number.isFinite(weightNumber) ||
      setsNumber <= 0 ||
      repsNumber <= 0 ||
      weightNumber < 0
    ) {
      Alert.alert("Invalid values", "Check your sets, reps and weight.");
      return;
    }

    try {
      await addExercise(db, {
        name: name.trim(),
        sets: setsNumber,
        reps: repsNumber,
        weight: weightNumber,
        muscle: muscle.trim(),
      });

      setName("");
      await loadExercises();
    } catch (error) {
      console.error("Error adding exercise:", error);
      Alert.alert("Error", "Could not save the exercise.");
    }
  }

  // Increase exercise weight by 2.5 kg
  async function handleIncreaseWeight(exercise: Exercise) {
    try {
      await updateExerciseWeight(db, exercise.id, exercise.weight + 2.5);

      await loadExercises();
    } catch (error) {
      console.error("Error updating weight:", error);
    }
  }

  // Delete an exercise
  async function handleDeleteExercise(id: string) {
    try {
      await deleteExercise(db, id);
      await loadExercises();
    } catch (error) {
      console.error("Error deleting exercise:", error);
    }
  }

  // Display one exercise
  function renderExercise({ item }: { item: Exercise }) {
    return (
      <View style={styles.exerciseCard}>
        <Text style={styles.exerciseName}>{item.name}</Text>

        <Text style={styles.exerciseDetails}>
          {item.muscle} | {item.sets} sets | {item.reps} reps
        </Text>

        <Text style={styles.weightText}>{item.weight} kg</Text>

        <View style={styles.actionRow}>
          <Pressable
            style={styles.updateButton}
            onPress={() => handleIncreaseWeight(item)}
          >
            <Text style={styles.buttonText}>+2.5 kg</Text>
          </Pressable>

          <Pressable
            style={styles.deleteButton}
            onPress={() => handleDeleteExercise(item.id)}
          >
            <Text style={styles.buttonText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>SQLite Database Demo</Text>

      <Text style={styles.label}>Exercise Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Bench Press"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Muscle Group</Text>
      <TextInput
        style={styles.input}
        placeholder="Example: Chest"
        value={muscle}
        onChangeText={setMuscle}
      />

      <Text style={styles.label}>Sets</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={sets}
        onChangeText={setSets}
      />

      <Text style={styles.label}>Reps</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        value={reps}
        onChangeText={setReps}
      />

      <Text style={styles.label}>Weight (kg)</Text>
      <TextInput
        style={styles.input}
        keyboardType="decimal-pad"
        value={weight}
        onChangeText={setWeight}
      />

      <Pressable style={styles.addButton} onPress={handleAddExercise}>
        <Text style={styles.buttonText}>Add Exercise</Text>
      </Pressable>

      <Text style={styles.sectionHeading}>
        Saved Exercises ({exerciseCount})
      </Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={renderExercise}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No exercises saved yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#090B0C",
    padding: 20,
    paddingTop: 55,
  },
  heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#A3FF3F",
    marginBottom: 20,
  },
  label: {
    color: "#FFFFFF",
    marginBottom: 5,
    fontSize: 13,
  },
  input: {
    backgroundColor: "#202526",
    color: "#FFFFFF",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "#A3FF3F",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  buttonText: {
    color: "#090B0C",
    fontWeight: "bold",
  },
  sectionHeading: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    marginTop: 22,
    marginBottom: 12,
  },
  exerciseCard: {
    backgroundColor: "#202526",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  exerciseName: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  exerciseDetails: {
    color: "#C4C8CC",
    marginTop: 5,
  },
  weightText: {
    color: "#A3FF3F",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },
  updateButton: {
    backgroundColor: "#A3FF3F",
    padding: 10,
    borderRadius: 7,
  },
  deleteButton: {
    backgroundColor: "#FF5B5B",
    padding: 10,
    borderRadius: 7,
  },
  emptyText: {
    color: "#C4C8CC",
    marginTop: 10,
  },
});
