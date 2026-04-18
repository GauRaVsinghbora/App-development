import { Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  return (
    <View style={styles.container}>
      
      {/* App Title */}
      <Text style={styles.title}>GitHub Finder</Text>
      <Text style={styles.subtitle}>
        Search and explore GitHub profiles in a clean and simple way.
      </Text>

      {/* Features */}
      <View style={styles.card}>
        <Ionicons name="person-circle-outline" size={28} color="#fff" />
        <Text style={styles.cardText}>View user profiles</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="git-branch-outline" size={28} color="#fff" />
        <Text style={styles.cardText}>Browse repositories</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="search-outline" size={28} color="#fff" />
        <Text style={styles.cardText}>Search any GitHub user</Text>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Built with React Native 🚀
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  subtitle: {
    color: "#aaa",
    marginBottom: 30,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    gap: 10,
  },
  cardText: {
    color: "#fff",
    fontSize: 16,
  },
  footer: {
    marginTop: 30,
    textAlign: "center",
    color: "#666",
  },
});