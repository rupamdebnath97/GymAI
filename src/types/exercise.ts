export type WorkoutStatus = "not_started" | "in_progress" | "completed";

export type Exercise = {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
  muscle: string;

  // Optional information
  notes?: string;
};

export type Workout = {
  id: string;
  name: string;
  date: string;

  status: WorkoutStatus;

  exercises: Exercise[];
};

export type WorkoutSet = {
  id: string;
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
};
