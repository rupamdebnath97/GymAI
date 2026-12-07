import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { useState } from "react";
import { Colors } from "../theme/colors";

export default function InputDemo() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Your Profile</Text>

      <Text style={styles.subtitle}>Enter your fitness information</Text>

      {/* Name */}
      <Text style={styles.label}>Full Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        placeholderTextColor="#888888"
        value={name}
        onChangeText={setName}
        keyboardType="default"
        autoCapitalize="words"
        returnKeyType="next"
      />

      {/* Age */}
      <Text style={styles.label}>Age</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your age"
        placeholderTextColor="#888888"
        value={age}
        onChangeText={setAge}
        keyboardType="number-pad"
        maxLength={3}
        returnKeyType="next"
      />

      {/* Weight */}
      <Text style={styles.label}>Body Weight (kg)</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter body weight"
        placeholderTextColor="#888888"
        value={weight}
        onChangeText={setWeight}
        keyboardType="decimal-pad"
        returnKeyType="next"
      />

      {/* Email */}
      <Text style={styles.label}>Email</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter email"
        placeholderTextColor="#888888"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />

      {/* Notes */}
      <Text style={styles.label}>Fitness Notes</Text>

      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="Write about your fitness goals..."
        placeholderTextColor="#888888"
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />

      <Text style={styles.previewTitle}>Input Preview</Text>

      <View style={styles.preview}>
        <Text style={styles.previewText}>Name: {name || "Not entered"}</Text>

        <Text style={styles.previewText}>Age: {age || "Not entered"}</Text>

        <Text style={styles.previewText}>
          Weight: {weight || "Not entered"} kg
        </Text>

        <Text style={styles.previewText}>Email: {email || "Not entered"}</Text>

        <Text style={styles.previewText}>Notes: {notes || "Not entered"}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingTop: 65,
    paddingHorizontal: 20,
    paddingBottom: 40,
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
    marginBottom: 25,
  },

  label: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 18,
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

  notesInput: {
    height: 120,
  },

  previewTitle: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 12,
  },

  preview: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },

  previewText: {
    color: Colors.secondaryText,
    fontSize: 14,
  },
});
