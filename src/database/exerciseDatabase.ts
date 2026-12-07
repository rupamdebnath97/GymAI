import type { SQLiteDatabase } from "expo-sqlite";
import type { Exercise } from "../types/exercise";

// CREATE: Add a new exercise
export async function addExercise(
  db: SQLiteDatabase,
  exercise: Omit<Exercise, "id">,
) {
  const id = Date.now().toString();

  await db.runAsync(
    `INSERT INTO exercises
    (id, name, sets, reps, weight, muscle)
    VALUES (?, ?, ?, ?, ?, ?)`,
    id,
    exercise.name,
    exercise.sets,
    exercise.reps,
    exercise.weight,
    exercise.muscle,
  );
}

// READ: Get all exercises
export async function getExercises(db: SQLiteDatabase): Promise<Exercise[]> {
  return await db.getAllAsync<Exercise>(
    "SELECT * FROM exercises ORDER BY name ASC",
  );
}

// UPDATE: Change exercise weight
export async function updateExerciseWeight(
  db: SQLiteDatabase,
  id: string,
  newWeight: number,
) {
  await db.runAsync(
    "UPDATE exercises SET weight = ? WHERE id = ?",
    newWeight,
    id,
  );
}

// DELETE: Remove an exercise
export async function deleteExercise(db: SQLiteDatabase, id: string) {
  await db.runAsync("DELETE FROM exercises WHERE id = ?", id);
}

export async function getExerciseCount(db: SQLiteDatabase): Promise<number> {
  const result = await db.getFirstAsync<{ total: number }>(
    "SELECT COUNT(*) AS total FROM exercises",
  );

  return result?.total ?? 0;
}
