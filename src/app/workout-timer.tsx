import { Pressable, StyleSheet, Text, View } from "react-native";

import { useEffect, useState } from "react";
import { Colors } from "../theme/colors";

export default function WorkoutTimer() {
  // Workout status
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Time tracking
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [workoutDate, setWorkoutDate] = useState("");

  // Update timer every second
  useEffect(() => {
    if (!isRunning || startTime === null) {
      return;
    }

    const interval = setInterval(() => {
      const currentElapsed = Math.floor((Date.now() - startTime) / 1000);

      setElapsedSeconds(currentElapsed);
    }, 1000);

    // Clean up interval
    return () => clearInterval(interval);
  }, [isRunning, startTime]);

  // Start workout
  const startWorkout = () => {
    const now = Date.now();

    setStartTime(now);
    setWorkoutDate(new Date(now).toISOString());
    setElapsedSeconds(0);

    setHasStarted(true);
    setIsRunning(true);
  };

  // Pause workout
  const pauseWorkout = () => {
    if (startTime === null) {
      return;
    }

    const currentElapsed = Math.floor((Date.now() - startTime) / 1000);

    setElapsedSeconds(currentElapsed);
    setIsRunning(false);
    setStartTime(null);
  };

  // Resume workout
  const resumeWorkout = () => {
    setStartTime(Date.now() - elapsedSeconds * 1000);
    setIsRunning(true);
  };

  // Finish workout
  const finishWorkout = () => {
    if (startTime !== null) {
      const currentElapsed = Math.floor((Date.now() - startTime) / 1000);

      setElapsedSeconds(currentElapsed);
    }

    setIsRunning(false);
    setStartTime(null);
    setHasStarted(false);
  };

  // Convert seconds into HH:MM:SS
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const remainingSeconds = seconds % 60;

    return [hours, minutes, remainingSeconds]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  // Format workout date
  const formattedDate = workoutDate
    ? new Date(workoutDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not started";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Timer</Text>

      <Text style={styles.subtitle}>Track your training duration</Text>

      {/* Workout date */}
      <View style={styles.dateCard}>
        <Text style={styles.label}>WORKOUT DATE</Text>

        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      {/* Timer */}
      <View style={styles.timerCard}>
        <Text style={styles.timerLabel}>ELAPSED TIME</Text>

        <Text style={styles.timer}>{formatTime(elapsedSeconds)}</Text>

        <Text style={styles.status}>
          {isRunning
            ? "WORKOUT IN PROGRESS"
            : hasStarted
              ? "WORKOUT PAUSED"
              : elapsedSeconds > 0
                ? "WORKOUT FINISHED"
                : "READY TO START"}
        </Text>
      </View>

      {/* Controls */}
      {!hasStarted ? (
        <Pressable style={styles.startButton} onPress={startWorkout}>
          <Text style={styles.startButtonText}>START WORKOUT</Text>
        </Pressable>
      ) : (
        <View style={styles.controls}>
          {isRunning ? (
            <Pressable style={styles.pauseButton} onPress={pauseWorkout}>
              <Text style={styles.pauseText}>PAUSE</Text>
            </Pressable>
          ) : (
            <Pressable style={styles.startButton} onPress={resumeWorkout}>
              <Text style={styles.startButtonText}>RESUME</Text>
            </Pressable>
          )}

          <Pressable style={styles.finishButton} onPress={finishWorkout}>
            <Text style={styles.finishText}>FINISH</Text>
          </Pressable>
        </View>
      )}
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
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    color: Colors.secondaryText,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 35,
  },

  dateCard: {
    backgroundColor: Colors.surface,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 20,
  },

  label: {
    color: Colors.secondaryText,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },

  date: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 10,
  },

  timerCard: {
    backgroundColor: Colors.surface,
    padding: 30,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    marginBottom: 25,
  },

  timerLabel: {
    color: Colors.secondaryText,
    fontSize: 12,
    letterSpacing: 2,
  },

  timer: {
    color: Colors.primary,
    fontSize: 42,
    fontWeight: "bold",
    marginVertical: 20,
  },

  status: {
    color: Colors.secondaryText,
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  controls: {
    flexDirection: "row",
    gap: 12,
  },

  startButton: {
    backgroundColor: Colors.primary,
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    flex: 1,
  },

  startButtonText: {
    color: Colors.background,
    fontWeight: "bold",
  },

  pauseButton: {
    backgroundColor: "#383838",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    flex: 1,
  },

  pauseText: {
    color: Colors.text,
    fontWeight: "bold",
  },

  finishButton: {
    backgroundColor: "#3A2020",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    flex: 1,
  },

  finishText: {
    color: "#FF6464",
    fontWeight: "bold",
  },
});
