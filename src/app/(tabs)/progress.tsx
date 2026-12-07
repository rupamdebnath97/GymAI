import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../theme/colors";

export default function ProgressScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Progress</Text>
      <Text style={styles.subtitle}>
        Monitor your strength and body weight.
      </Text>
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
    marginTop: 10,
    fontSize: 14,
  },
});
