import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../theme/colors";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>
        Manage your personal fitness information.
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
