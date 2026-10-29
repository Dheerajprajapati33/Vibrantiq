import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShowFormsQuery } from "../../redux/profile/profileApi";

export default function AboutUs() {
  const {
    data: aboutData = [],
    isLoading,
    isError,
  } = useShowFormsQuery("about_us");

  const about = aboutData?.[0];

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>About Us</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {isLoading ? (
            <ActivityIndicator size="large" color="#2563EB" />
          ) : isError ? (
            <View style={styles.card}>
              <Text style={styles.description}>
                Unable to load About Us details.
              </Text>
            </View>
          ) : (
            <View style={styles.card}>
              <Text style={styles.title}>{about?.Heading || "About Us"}</Text>

              <Text style={styles.description}>
                {about?.Content || "No information available."}
              </Text>

              <Text style={styles.footerText}>
                Thank you for choosing our platform.
              </Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    backgroundColor: "#2563EB",
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,

    flexDirection: "row",
    alignItems: "center",

    elevation: 10,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    marginLeft: 10,
  },

  contentContainer: {
    padding: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 5,

    elevation: 3,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 24,
    marginBottom: 15,
  },

  footerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2563EB",
    marginTop: 10,
  },
});
