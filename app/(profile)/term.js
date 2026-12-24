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
  TERMS_GRIEVANCE,
  TERMS_INTRO,
  TERMS_META,
  TERMS_SECTIONS,
  TERMS_SUPPORT,
} from "../../constants/termsData";
import { useShowFormsQuery } from "../../redux/profile/profileApi";

export default function Term() {
  const { data: termData = [], isLoading } =
    useShowFormsQuery("termComdition");

  const apiTerm = termData?.[0];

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
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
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
              Terms & Conditions – {TERMS_META.appName}
            </Text>
            <Text style={styles.updatedText}>
              Last Updated: {TERMS_META.lastUpdated}
            </Text>

            {apiTerm?.Content &&
              apiTerm.Content !== "No information available." && (
                <View style={styles.noticeBox}>
                  <Text style={styles.noticeTitle}>
                    {apiTerm.Heading || "Notice"}
                  </Text>
                  <Text style={styles.description}>{apiTerm.Content}</Text>
                </View>
              )}

            <Text style={styles.description}>{TERMS_INTRO.summary}</Text>
            <Text style={styles.description}>{TERMS_INTRO.scope}</Text>

            {TERMS_SECTIONS.map((sec) => (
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

                {sec.note ? (
                  <Text style={styles.noteText}>Note: {sec.note}</Text>
                ) : null}

                {sec.isGrievanceSection && (
                  <View style={styles.contactBox}>
                    <Text style={styles.contactText}>
                      Grievance Officer: {TERMS_GRIEVANCE.officer}
                    </Text>
                    <TouchableOpacity
                      onPress={() => openLink(`mailto:${TERMS_GRIEVANCE.email}`)}
                    >
                      <Text style={styles.linkText}>
                        Email: {TERMS_GRIEVANCE.email}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        openLink(
                          `tel:${TERMS_GRIEVANCE.phone.replace(/\s+/g, "")}`
                        )
                      }
                    >
                      <Text style={styles.linkText}>
                        Phone: {TERMS_GRIEVANCE.phone}
                      </Text>
                    </TouchableOpacity>
                    <Text style={styles.contactText}>
                      Jurisdiction: {TERMS_GRIEVANCE.jurisdiction}
                    </Text>
                  </View>
                )}

                {sec.isSupportSection && (
                  <View style={styles.contactBox}>
                    <TouchableOpacity
                      onPress={() => openLink(`mailto:${TERMS_SUPPORT.email}`)}
                    >
                      <Text style={styles.linkText}>
                        Email: {TERMS_SUPPORT.email}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        openLink(
                          `tel:${TERMS_SUPPORT.phone.replace(/\s+/g, "")}`
                        )
                      }
                    >
                      <Text style={styles.linkText}>
                        Phone: {TERMS_SUPPORT.phone}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => openLink(TERMS_SUPPORT.url)}
                    >
                      <Text style={styles.linkText}>
                        Website: {TERMS_SUPPORT.website}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))}

            <Text style={styles.footerText}>
              By continuing to use Vibrantiq, you agree to these Terms &
              Conditions.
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
