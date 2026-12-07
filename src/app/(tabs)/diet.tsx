import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../theme/colors";

export default function DietScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nutrition</Text>
      <Text style={styles.subtitle}>Track your daily calories and macros.</Text>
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
