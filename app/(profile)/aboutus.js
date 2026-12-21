import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AboutUs() {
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
          <View style={styles.card}>
            <Text style={styles.title}>About Vibrantiq</Text>

            <Text style={styles.description}>
              Vibrantiq is an all-in-one platform designed to bring people,
              professionals, service providers and communities closer together.
            </Text>

            <Text style={styles.description}>
              Our aim is to make discovering useful information and connecting
              with the right people easier, faster and more convenient. Through
              a single platform, users can explore different categories,
              including medical professionals, advocates, court-related
              information, contacts, group administrators, service providers and
              job opportunities.
            </Text>

            <Text style={styles.description}>
              We believe that better connections create better opportunities.
              That&apos;s why Vibrantiq focuses on simplifying information
              sharing, professional networking and community connections through
              an easy-to-use digital experience.
            </Text>

            <Text style={styles.description}>
              Whether you are a professional looking to share your details, a
              service provider seeking new connections, a job seeker exploring
              opportunities or someone searching for relevant information,
              Vibrantiq provides a convenient place to get started.
            </Text>

            <Text style={styles.sectionTitle}>Our Mission</Text>
            <Text style={styles.description}>
              To make professional networking, information discovery and
              community connections accessible through one reliable and
              user-friendly digital platform.
            </Text>

            <Text style={styles.sectionTitle}>Our Vision</Text>
            <Text style={styles.description}>
              To build a connected digital ecosystem where people can discover
              opportunities, exchange useful information and establish
              meaningful professional connections.
            </Text>

            <Text style={styles.footerText}>
              Vibrantiq – Bringing People, Services and Opportunities Together.
            </Text>
          </View>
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

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
    marginTop: 6,
    marginBottom: 8,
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
