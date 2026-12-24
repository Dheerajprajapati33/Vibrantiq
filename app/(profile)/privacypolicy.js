import React from "react";
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

import {
  GRIEVANCE_CONTACT,
  PRIVACY_INTRO,
  PRIVACY_POLICY_META,
  PRIVACY_SECTIONS,
} from "../../constants/privacyPolicyData";
import { useShowFormsQuery } from "../../redux/profile/profileApi";

export default function PrivacyPolicy() {
  const { data: privacyData = [], isLoading } =
    useShowFormsQuery("Privacypolicy");

  const apiPrivacy = privacyData?.[0];

  const openLink = (url) => {
    if (url) {
      Linking.openURL(url).catch((err) =>
        console.warn("Unable to open link:", err)
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Simple Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
      </View>

      <SafeAreaView edges={["bottom", "left", "right"]} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {isLoading && (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color="#2563EB" />
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}

          <View style={styles.card}>
            <Text style={styles.title}>
              Privacy Policy – {PRIVACY_POLICY_META.appName}
            </Text>
            <Text style={styles.updatedText}>
              Last Updated: {PRIVACY_POLICY_META.lastUpdated}
            </Text>

            {apiPrivacy?.Content &&
              apiPrivacy.Content !== "No information available." && (
                <View style={styles.noticeBox}>
                  <Text style={styles.noticeTitle}>
                    {apiPrivacy.Heading || "Notice"}
                  </Text>
                  <Text style={styles.description}>{apiPrivacy.Content}</Text>
                </View>
              )}

            <Text style={styles.description}>{PRIVACY_INTRO.summary}</Text>
            <Text style={styles.description}>{PRIVACY_INTRO.scope}</Text>

            {PRIVACY_SECTIONS.map((sec) => (
              <View key={sec.id} style={styles.sectionBlock}>
                <Text style={styles.sectionTitle}>
                  {sec.id}. {sec.title}
                </Text>

                {sec.intro ? (
                  <Text style={styles.description}>{sec.intro}</Text>
                ) : null}

                {sec.paragraph ? (
                  <Text style={styles.description}>{sec.paragraph}</Text>
                ) : null}

                {sec.items?.length > 0 && (
                  <View style={styles.bulletList}>
                    {sec.items.map((item, idx) => (
                      <Text key={idx} style={styles.bulletItem}>
                        • {item}
                      </Text>
                    ))}
                  </View>
                )}

                {sec.subsections?.length > 0 &&
                  sec.subsections.map((sub, sIdx) => (
                    <View key={sIdx} style={styles.subsectionBlock}>
                      <Text style={styles.subsectionTitle}>
                        {sub.tag}. {sub.title}
                      </Text>
                      {sub.intro ? (
                        <Text style={styles.description}>{sub.intro}</Text>
                      ) : null}
                      {sub.paragraph ? (
                        <Text style={styles.description}>{sub.paragraph}</Text>
                      ) : null}
                      {sub.items?.length > 0 && (
                        <View style={styles.bulletList}>
                          {sub.items.map((subItem, iIdx) => (
                            <Text key={iIdx} style={styles.bulletItem}>
                              • {subItem}
                            </Text>
                          ))}
                        </View>
                      )}
                      {sub.note ? (
                        <Text style={styles.noteText}>Note: {sub.note}</Text>
                      ) : null}
                    </View>
                  ))}

                {sec.note ? (
                  <Text style={styles.noteText}>Note: {sec.note}</Text>
                ) : null}

                {sec.isContactSection && (
                  <View style={styles.contactBox}>
                    <Text style={styles.contactText}>
                      Grievance Officer: {GRIEVANCE_CONTACT.officer}
                    </Text>
                    <TouchableOpacity
                      onPress={() =>
                        openLink(`mailto:${GRIEVANCE_CONTACT.email}`)
                      }
                    >
                      <Text style={styles.linkText}>
                        Email: {GRIEVANCE_CONTACT.email}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        openLink(
                          `tel:${GRIEVANCE_CONTACT.phone.replace(/\s+/g, "")}`
                        )
                      }
                    >
                      <Text style={styles.linkText}>
                        Phone: {GRIEVANCE_CONTACT.phone}
                      </Text>
                    </TouchableOpacity>
                    <Text style={styles.contactText}>
                      Address: {GRIEVANCE_CONTACT.address}
                    </Text>
                  </View>
                )}
              </View>
            ))}

            <Text style={styles.footerText}>
              By continuing to use Vibrantiq, you acknowledge and agree to this
              Privacy Policy.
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
    paddingTop: 56,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    flexDirection: "row",
    alignItems: "center",
    elevation: 6,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginLeft: 10,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#64748B",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 4,
  },
  updatedText: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 14,
  },
  noticeBox: {
    backgroundColor: "#EFF6FF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  noticeTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E40AF",
    marginBottom: 4,
  },
  sectionBlock: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
  },
  subsectionBlock: {
    marginTop: 6,
    paddingLeft: 10,
  },
  subsectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 4,
  },
  description: {
    fontSize: 14.5,
    color: "#475569",
    lineHeight: 22,
    marginBottom: 8,
  },
  bulletList: {
    marginBottom: 8,
    paddingLeft: 6,
  },
  bulletItem: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 21,
    marginBottom: 4,
  },
  noteText: {
    fontSize: 13.5,
    color: "#92400E",
    backgroundColor: "#FEF3C7",
    padding: 10,
    borderRadius: 8,
    lineHeight: 20,
    marginBottom: 8,
  },
  contactBox: {
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 22,
  },
  linkText: {
    fontSize: 14,
    color: "#2563EB",
    fontWeight: "600",
    lineHeight: 24,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563EB",
    marginTop: 14,
    lineHeight: 20,
  },
});
