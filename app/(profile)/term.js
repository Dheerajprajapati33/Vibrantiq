import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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

const CATEGORIES = [
  "All",
  "Platform & Listings",
  "User Conduct",
  "Payments & Refunds",
  "Disclaimers & Liability",
  "Legal & Contact",
];

export default function Term() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const {
    data: termData = [],
    isLoading,
    isError,
  } = useShowFormsQuery("termComdition");

  const apiTerm = termData?.[0];

  // Filter sections based on search query and category
  const filteredSections = useMemo(() => {
    let list = TERMS_SECTIONS;

    if (selectedCategory !== "All") {
      list = list.filter((sec) => sec.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((sec) => {
        const inTitle = sec.title.toLowerCase().includes(q);
        const inIntro = sec.intro ? sec.intro.toLowerCase().includes(q) : false;
        const inParagraph = sec.paragraph
          ? sec.paragraph.toLowerCase().includes(q)
          : false;
        const inItems = sec.items
          ? sec.items.some((i) => i.toLowerCase().includes(q))
          : false;
        const inNote = sec.note ? sec.note.toLowerCase().includes(q) : false;
        return inTitle || inIntro || inParagraph || inItems || inNote;
      });
    }

    return list;
  }, [searchQuery, selectedCategory]);

  const handleEmailPress = (email) => {
    if (email) {
      Linking.openURL(`mailto:${email}`).catch((err) =>
        console.warn("Unable to open mail client:", err)
      );
    }
  };

  const handlePhonePress = (phone) => {
    if (phone) {
      Linking.openURL(`tel:${phone.replace(/\s+/g, "")}`).catch((err) =>
        console.warn("Unable to open phone dialer:", err)
      );
    }
  };

  const handleWebsitePress = (url) => {
    if (url) {
      const fullUrl = url.startsWith("http") ? url : `https://${url}`;
      Linking.openURL(fullUrl).catch((err) =>
        console.warn("Unable to open browser:", err)
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={26} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Terms & Conditions</Text>
            <Text style={styles.headerSubtitle}>
              {TERMS_META.appName} • Last Updated: {TERMS_META.lastUpdated}
            </Text>
          </View>

          <View style={styles.headerBadge}>
            <Ionicons
              name="document-text"
              size={20}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* In-Header Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94A3B8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search in terms (e.g. refund, broker, delete)..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <SafeAreaView edges={["bottom", "left", "right"]} style={{ flex: 1 }}>
        {/* Quick Filter Categories */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryChip,
                    isActive && styles.categoryChipActive,
                  ]}
                  onPress={() => setSelectedCategory(cat)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      isActive && styles.categoryChipTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Backend API custom banner if provided */}
          {isLoading ? (
            <View style={styles.loadingCard}>
              <ActivityIndicator size="small" color="#2563EB" />
              <Text style={styles.loadingText}>Syncing latest terms...</Text>
            </View>
          ) : isError ? null : apiTerm?.Content &&
            apiTerm.Content !== "No information available." ? (
            <View style={styles.apiNoticeCard}>
              <View style={styles.apiNoticeHeader}>
                <Ionicons name="information-circle" size={20} color="#2563EB" />
                <Text style={styles.apiNoticeTitle}>
                  {apiTerm.Heading || "Special Notice"}
                </Text>
              </View>
              <Text style={styles.apiNoticeContent}>{apiTerm.Content}</Text>
            </View>
          ) : null}

          {/* Intro Hero Card */}
          {searchQuery === "" && selectedCategory === "All" && (
            <View style={styles.heroCard}>
              <View style={styles.heroHeader}>
                <View style={styles.heroIconBox}>
                  <Ionicons name="document-text" size={26} color="#2563EB" />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.heroTitle}>Terms of Service</Text>
                  <Text style={styles.heroBadge}>User Agreement</Text>
                </View>
              </View>

              <Text style={styles.heroSummary}>{TERMS_INTRO.summary}</Text>
              <Text style={styles.heroScope}>{TERMS_INTRO.scope}</Text>

              {/* Highlights */}
              <View style={styles.highlightsContainer}>
                {TERMS_INTRO.highlights.map((h, idx) => (
                  <View key={idx} style={styles.highlightItem}>
                    <Ionicons name={h.icon} size={18} color="#2563EB" />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={styles.highlightTitle}>{h.title}</Text>
                      <Text style={styles.highlightDesc}>{h.desc}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Filter Status */}
          {(searchQuery !== "" || selectedCategory !== "All") && (
            <View style={styles.filterStatusRow}>
              <Text style={styles.filterStatusText}>
                Showing {filteredSections.length} of {TERMS_SECTIONS.length}{" "}
                sections
              </Text>
              {(searchQuery !== "" || selectedCategory !== "All") && (
                <TouchableOpacity
                  onPress={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                >
                  <Text style={styles.filterResetText}>Reset</Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Render Sections */}
          {filteredSections.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="search-outline" size={44} color="#94A3B8" />
              <Text style={styles.emptyTitle}>No matching terms found</Text>
              <Text style={styles.emptySubtitle}>
                Try searching for keywords like "refund", "property",
                "matrimonial", "agency", or "payment".
              </Text>
            </View>
          ) : (
            filteredSections.map((sec) => (
              <View key={sec.id} style={styles.sectionCard}>
                {/* Section Header */}
                <View style={styles.sectionHeader}>
                  <View style={styles.sectionBadge}>
                    <Text style={styles.sectionBadgeText}>{sec.badge}</Text>
                  </View>

                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.sectionTitle}>{sec.title}</Text>
                  </View>

                  <View style={styles.sectionIconWrap}>
                    <Ionicons name={sec.icon} size={20} color="#2563EB" />
                  </View>
                </View>

                {/* Section Intro */}
                {sec.intro && (
                  <Text style={styles.sectionIntro}>{sec.intro}</Text>
                )}

                {/* Section Paragraph */}
                {sec.paragraph && (
                  <Text style={styles.sectionParagraph}>{sec.paragraph}</Text>
                )}

                {/* Bullet Items */}
                {sec.items && sec.items.length > 0 && (
                  <View style={styles.bulletList}>
                    {sec.items.map((item, idx) => (
                      <View key={idx} style={styles.bulletRow}>
                        <View style={styles.bulletDot} />
                        <Text style={styles.bulletText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Section Note */}
                {sec.note && (
                  <View style={styles.noteBox}>
                    <Ionicons
                      name="information-circle-outline"
                      size={18}
                      color="#D97706"
                    />
                    <Text style={styles.noteText}>{sec.note}</Text>
                  </View>
                )}

                {/* Section 27: Grievance Redressal Card */}
                {sec.isGrievanceSection && (
                  <View style={styles.actionContainer}>
                    <View style={styles.officerRow}>
                      <Ionicons
                        name="person-circle-outline"
                        size={22}
                        color="#2563EB"
                      />
                      <Text style={styles.officerText}>
                        Grievance Officer:{" "}
                        <Text style={{ fontWeight: "700" }}>
                          {TERMS_GRIEVANCE.officer}
                        </Text>
                      </Text>
                    </View>

                    {/* Email Action */}
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleEmailPress(TERMS_GRIEVANCE.email)}
                      activeOpacity={0.8}
                    >
                      <View style={styles.actionIconWrap}>
                        <Ionicons name="mail" size={18} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.actionLabel}>Grievance Email</Text>
                        <Text style={styles.actionValue}>
                          {TERMS_GRIEVANCE.email}
                        </Text>
                      </View>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#2563EB"
                      />
                    </TouchableOpacity>

                    {/* Phone Action */}
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handlePhonePress(TERMS_GRIEVANCE.phone)}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[
                          styles.actionIconWrap,
                          { backgroundColor: "#10B981" },
                        ]}
                      >
                        <Ionicons name="call" size={18} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.actionLabel}>Grievance Phone</Text>
                        <Text style={styles.actionValue}>
                          {TERMS_GRIEVANCE.phone}
                        </Text>
                      </View>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#10B981"
                      />
                    </TouchableOpacity>

                    {/* Address Row */}
                    <View style={styles.addressRow}>
                      <Ionicons
                        name="location-outline"
                        size={20}
                        color="#64748B"
                      />
                      <Text style={styles.addressText}>
                        Jurisdiction & Redressal:{" "}
                        <Text style={{ fontWeight: "600", color: "#1E293B" }}>
                          {TERMS_GRIEVANCE.jurisdiction}
                        </Text>
                      </Text>
                    </View>
                  </View>
                )}

                {/* Section 34: General Support Contact Card */}
                {sec.isSupportSection && (
                  <View style={styles.actionContainer}>
                    {/* Support Email */}
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleEmailPress(TERMS_SUPPORT.email)}
                      activeOpacity={0.8}
                    >
                      <View style={styles.actionIconWrap}>
                        <Ionicons name="mail" size={18} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.actionLabel}>Customer Support</Text>
                        <Text style={styles.actionValue}>
                          {TERMS_SUPPORT.email}
                        </Text>
                      </View>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#2563EB"
                      />
                    </TouchableOpacity>

                    {/* Support Phone */}
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handlePhonePress(TERMS_SUPPORT.phone)}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[
                          styles.actionIconWrap,
                          { backgroundColor: "#10B981" },
                        ]}
                      >
                        <Ionicons name="call" size={18} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.actionLabel}>Helpline</Text>
                        <Text style={styles.actionValue}>
                          {TERMS_SUPPORT.phone}
                        </Text>
                      </View>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#10B981"
                      />
                    </TouchableOpacity>

                    {/* Website */}
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => handleWebsitePress(TERMS_SUPPORT.url)}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[
                          styles.actionIconWrap,
                          { backgroundColor: "#6366F1" },
                        ]}
                      >
                        <Ionicons name="globe" size={18} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, marginLeft: 12 }}>
                        <Text style={styles.actionLabel}>Official Website</Text>
                        <Text style={styles.actionValue}>
                          {TERMS_SUPPORT.website}
                        </Text>
                      </View>
                      <Ionicons
                        name="open-outline"
                        size={18}
                        color="#6366F1"
                      />
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            ))
          )}

          {/* Footer Card */}
          <View style={styles.footerCard}>
            <Ionicons name="checkmark-done-circle" size={28} color="#2563EB" />
            <Text style={styles.footerHeading}>
              Thank you for being part of Vibrantiq
            </Text>
            <Text style={styles.footerSub}>
              By continuing to use our services, you agree to abide by these
              Terms & Conditions and our Privacy Policy.
            </Text>
            <View style={styles.footerDivider} />
            <Text style={styles.footerLegal}>
              © {new Date().getFullYear()} Vibrantiq. All rights reserved.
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
    backgroundColor: "#F1F5F9",
  },

  /* Header */
  header: {
    backgroundColor: "#2563EB",
    paddingTop: 54,
    paddingBottom: 20,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    elevation: 8,
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    color: "#DBEAFE",
    fontSize: 12,
    marginTop: 2,
    fontWeight: "500",
  },
  headerBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  /* Search */
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: "#1E293B",
    padding: 0,
  },

  /* Categories */
  categoryContainer: {
    backgroundColor: "#F8FAFC",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  categoryScroll: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#E2E8F0",
  },
  categoryChipActive: {
    backgroundColor: "#2563EB",
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#475569",
  },
  categoryChipTextActive: {
    color: "#FFFFFF",
  },

  /* Content */
  contentContainer: {
    padding: 16,
    paddingBottom: 40,
  },

  /* Loading & Notices */
  loadingCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
    justifyContent: "center",
  },
  loadingText: {
    marginLeft: 10,
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "600",
  },
  apiNoticeCard: {
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#2563EB",
  },
  apiNoticeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  apiNoticeTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E40AF",
    marginLeft: 8,
  },
  apiNoticeContent: {
    fontSize: 13,
    color: "#1E3A8A",
    lineHeight: 20,
  },

  /* Hero Card */
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  heroHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  heroIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  heroBadge: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2563EB",
    marginTop: 2,
  },
  heroSummary: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 22,
    marginBottom: 10,
  },
  heroScope: {
    fontSize: 13,
    color: "#64748B",
    lineHeight: 20,
    marginBottom: 14,
  },
  highlightsContainer: {
    backgroundColor: "#F8FAFC",
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  highlightItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  highlightTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },
  highlightDesc: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 1,
  },

  /* Filter Status */
  filterStatusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  filterStatusText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748B",
  },
  filterResetText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2563EB",
  },

  /* Empty */
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 18,
  },

  /* Section Card */
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionBadge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  sectionBadgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#2563EB",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    letterSpacing: -0.2,
  },
  sectionIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  sectionIntro: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 21,
    marginBottom: 10,
    fontWeight: "500",
  },
  sectionParagraph: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 22,
    marginBottom: 10,
  },

  /* Bullets */
  bulletList: {
    gap: 8,
    marginTop: 4,
    marginBottom: 10,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2563EB",
    marginTop: 7,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    fontSize: 13.5,
    color: "#334155",
    lineHeight: 20,
  },

  /* Note Box */
  noteBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFBEB",
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: "#F59E0B",
  },
  noteText: {
    flex: 1,
    fontSize: 12.5,
    color: "#92400E",
    lineHeight: 18,
    marginLeft: 8,
  },

  /* Action Buttons Container (Sections 27, 34) */
  actionContainer: {
    marginTop: 10,
    gap: 10,
  },
  officerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  officerText: {
    fontSize: 13.5,
    color: "#1E293B",
    marginLeft: 8,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  actionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748B",
    textTransform: "uppercase",
  },
  actionValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 2,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
    marginTop: 4,
  },
  addressText: {
    flex: 1,
    fontSize: 12.5,
    color: "#64748B",
    marginLeft: 6,
    lineHeight: 18,
  },

  /* Footer */
  footerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  footerHeading: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 10,
  },
  footerSub: {
    fontSize: 13,
    color: "#64748B",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 19,
  },
  footerDivider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    width: "80%",
    marginVertical: 16,
  },
  footerLegal: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
  },
});
