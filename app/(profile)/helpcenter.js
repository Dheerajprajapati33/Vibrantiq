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

export default function HelpCenter() {
  // const faqs = [
  //   {
  //     question: "How do I update my profile?",
  //     answer: "Go to Profile > Edit Profile and update your details.",
  //   },
  //   {
  //     question: "How can I change my profile picture?",
  //     answer:
  //       "Open Edit Profile and tap on the camera icon to select an image from your gallery.",
  //   },
  //   {
  //     question: "How do I contact support?",
  //     answer:
  //       "You can reach our support team through email or the contact information provided below.",
  //   },
  //   {
  //     question: "Is my personal information secure?",
  //     answer:
  //       "Yes, we take appropriate measures to keep your information secure and protected.",
  //   },
  // ];

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Help Center</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Intro Card

          <View style={styles.card}>
            <Text style={styles.title}>Need Help?</Text>

            <Text style={styles.description}>
              Welcome to the Help Center. Here you can find answers to common
              questions and get support regarding the app.
            </Text>
          </View>

          {/* FAQ Section */}

          {/*<Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

          {faqs.map((item, index) => (
            <View key={index} style={styles.faqCard}>
              <Text style={styles.question}>{item.question}</Text>

              <Text style={styles.answer}>{item.answer}</Text>
            </View>
          ))} */}

          {/* Contact Card */}

          <View style={styles.contactCard}>
            <Text style={styles.contactTitle}>Contact Support</Text>

            <Text style={styles.contactText}>
              Email: vibrantiq.connect@gmail.com
            </Text>

            {/* <Text style={styles.contactText}>
              Phone: +91 9876543210
            </Text> */}

            {/*  <Text style={styles.contactText}>
              Available: Monday - Saturday
            </Text> */}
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
    paddingBottom: 40,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,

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
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#555",
    lineHeight: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2563EB",
    marginBottom: 15,
  },

  faqCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,

    elevation: 2,
  },

  question: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
    marginBottom: 8,
  },

  answer: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },

  contactCard: {
    backgroundColor: "#2563EB",
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
  },

  contactTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  contactText: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 6,
  },
});
