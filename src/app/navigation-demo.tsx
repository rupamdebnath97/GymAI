import { Pressable, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import { Colors } from "../theme/colors";

export default function NavigationDemo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Navigation Demo</Text>

      <Text style={styles.subtitle}>Learn how to move between screens</Text>

      {/* Push */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/layout-demo")}
      >
        <Text style={styles.buttonText}>OPEN LAYOUT DEMO</Text>
      </Pressable>

      {/* Replace */}
      <Pressable
        style={styles.button}
        onPress={() => router.replace("/input-demo")}
      >
        <Text style={styles.buttonText}>REPLACE WITH INPUT DEMO</Text>
      </Pressable>

      {/* Back */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>GO BACK</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  title: {
    color: Colors.primary,
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    color: Colors.secondaryText,
    marginTop: 10,
    marginBottom: 30,
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
  },

  buttonText: {
    color: Colors.background,
    fontWeight: "bold",
  },

  backButton: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  backText: {
    color: Colors.text,
    fontWeight: "bold",
  },
});
