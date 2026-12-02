import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../theme/colors";

type FeatureRowProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureRow({
  icon,
  title,
  description,
}: FeatureRowProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  icon: {
    fontSize: 24,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "bold",
  },

  description: {
    color: Colors.secondaryText,
    fontSize: 13,
    marginTop: 5,
  },
});
