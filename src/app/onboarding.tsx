import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useState } from "react";
import { Colors } from "../theme/colors";

export default function Onboarding() {
  // Store all profile information
  const [form, setForm] = useState({
    name: "",
    age: "",
    weight: "",
    goal: "",
  });

  // Store validation and submission status
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Validate and submit the form
  const handleSubmit = () => {
    setError("");

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    const age = Number(form.age);
    if (!form.age.trim() || !Number.isInteger(age) || age <= 0) {
      setError("Please enter a valid age.");
      return;
    }

    const weight = Number(form.weight);
    if (!form.weight.trim() || !Number.isFinite(weight) || weight <= 0) {
      setError("Please enter a valid weight.");
      return;
    }

    if (!form.goal.trim()) {
      setError("Please enter your fitness goal.");
      return;
    }

    // Form is valid
    setSubmitted(true);

    console.log("User Profile:", form);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Heading */}
        <Text style={styles.title}>Create Your Profile</Text>

        <Text style={styles.subtitle}>
          Let's personalize your GymAI experience.
        </Text>

        {/* Name */}
        <Text style={styles.label}>Your Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          placeholderTextColor="#888888"
          value={form.name}
          onChangeText={(text) => {
            setForm({ ...form, name: text });
            setError("");
          }}
          editable={!submitted}
        />

        {/* Age */}
        <Text style={styles.label}>Age</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your age"
          placeholderTextColor="#888888"
          keyboardType="numeric"
          value={form.age}
          onChangeText={(text) => {
            setForm({ ...form, age: text });
            setError("");
          }}
          editable={!submitted}
        />

        {/* Weight */}
        <Text style={styles.label}>Weight (kg)</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your weight"
          placeholderTextColor="#888888"
          keyboardType="decimal-pad"
          value={form.weight}
          onChangeText={(text) => {
            setForm({ ...form, weight: text });
            setError("");
          }}
          editable={!submitted}
        />

        {/* Fitness Goal */}
        <Text style={styles.label}>Fitness Goal</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. Muscle Gain"
          placeholderTextColor="#888888"
          value={form.goal}
          onChangeText={(text) => {
            setForm({ ...form, goal: text });
            setError("");
          }}
          editable={!submitted}
        />

        {/* Error Message */}
        {error !== "" && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Submit Button */}
        <Pressable
          style={[styles.button, submitted && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={submitted}
        >
          <Text style={styles.buttonText}>
            {submitted ? "PROFILE SAVED" : "SAVE PROFILE"}
          </Text>
        </Pressable>

        {/* Success Message */}
        {submitted ? (
          <View style={styles.successContainer}>
            <Text style={styles.successTitle}>Profile Created!</Text>

            <Text style={styles.successMessage}>
              Welcome to GymAI, {form.name}.
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// Styles
const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 28,
    paddingTop: 80,
    paddingBottom: 50,
  },

  title: {
    color: Colors.primary,
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    color: Colors.secondaryText,
    fontSize: 15,
    marginTop: 10,
    marginBottom: 30,
  },

  label: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 18,
  },

  input: {
    backgroundColor: Colors.surface,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },

  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 35,
  },

  disabledButton: {
    opacity: 0.5,
  },

  buttonText: {
    color: Colors.background,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 1,
  },

  errorContainer: {
    backgroundColor: "#301818",
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },

  errorText: {
    color: "#FF6464",
    fontSize: 13,
  },

  successContainer: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 14,
    padding: 18,
    marginTop: 24,
  },

  successTitle: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "bold",
  },

  successMessage: {
    color: Colors.text,
    fontSize: 14,
    marginTop: 8,
  },
});
