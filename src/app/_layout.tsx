import { Stack } from "expo-router";

import { SQLiteProvider, type SQLiteDatabase } from "expo-sqlite";

// Initialize the database
async function initializeDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS exercises (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      sets INTEGER NOT NULL,
      reps INTEGER NOT NULL,
      weight REAL NOT NULL,
      muscle TEXT NOT NULL
    );
  `);
}

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="gym-ai.db" onInit={initializeDatabase}>
      <Stack screenOptions={{ headerShown: false }} />
    </SQLiteProvider>
  );
}
