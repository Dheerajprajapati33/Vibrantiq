import {
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { Ionicons } from "@expo/vector-icons";

import { router, useLocalSearchParams } from "expo-router";

export default function InviteFriends() {
  /*
   * Profile screen se referralCode parameter aa raha hai.
   */
  const { referralCode } = useLocalSearchParams();

  /*
   * Kabhi-kabhi parameter array ke format mein aa sakta hai,
   * isliye safe string bana rahe hain.
   */
  const userReferralCode = Array.isArray(referralCode)
    ? referralCode[0]
    : referralCode || "";

  /*
   * Apna actual Play Store/App Store link yahan add karo.
   *
   * Android example:
   * https://play.google.com/store/apps/details?id=your.package.name
   */
  const appLink =
    "https://play.google.com/store/apps/details?id=com.vibrantiq.app";

  const handleInviteFriends = async () => {
    if (!userReferralCode) {
      Alert.alert(
        "Referral Code Not Found",
        "Aapka referral code nahi mila. Please profile screen par dobara jaakar try karein.",
      );

      return;
    }

    try {
      const shareMessage = `Join me on Vibrantiq!

Use my referral code: ${userReferralCode}

Download the app:
${appLink}`;

      const result = await Share.share(
        {
          title: "Invite Friends to Vibrantiq",
          message: shareMessage,
        },
        {
          dialogTitle: "Share Vibrantiq with your friends",
        },
      );

      if (result.action === Share.sharedAction) {
        console.log("APP INVITATION SHARED");
      }

      if (result.action === Share.dismissedAction) {
        console.log("SHARE DIALOG DISMISSED");
      }
    } catch (error) {
      console.log("SHARE INVITATION ERROR:", error);

      Alert.alert(
        "Unable to Share",
        "Invite message share nahi ho paya. Please dobara try karein.",
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Invite Friends</Text>
      </View>

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Card */}

          <View style={styles.heroCard}>
            <Ionicons name="people" size={70} color="#2563EB" />

            <Text style={styles.heroTitle}>Invite Your Friends</Text>

            <Text style={styles.heroDescription}>
              Share your referral code with friends and earn rewards when they
              join our platform.
            </Text>
          </View>

          {/* Referral Code */}

          <View style={styles.codeCard}>
            <Text style={styles.codeLabel}>Your Referral Code</Text>

            <Text style={styles.code}>
              {userReferralCode || "Code Not Available"}
            </Text>
          </View>

          {/* Benefits */}

          <View style={styles.benefitsCard}>
            <Text style={styles.sectionTitle}>Benefits</Text>

            <Text style={styles.benefit}>
              • Earn rewards for every successful referral
            </Text>

            <Text style={styles.benefit}>• Invite unlimited friends</Text>

            <Text style={styles.benefit}>• Get access to exclusive offers</Text>
          </View>

          {/* Invite Button */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.inviteButton,

              !userReferralCode && styles.disabledButton,
            ]}
            onPress={handleInviteFriends}
          >
            <Ionicons name="share-social" size={20} color="#fff" />

            <Text style={styles.inviteButtonText}>Invite Friends</Text>
          </TouchableOpacity>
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

  safeArea: {
    flex: 1,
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

  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 3,
  },

  heroTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    marginTop: 15,
  },

  heroDescription: {
    textAlign: "center",
    color: "#666",
    fontSize: 15,
    marginTop: 10,
    lineHeight: 24,
  },

  codeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 3,
  },

  codeLabel: {
    fontSize: 15,
    color: "#666",
  },

  code: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2563EB",
    marginTop: 10,
    letterSpacing: 2,
    textAlign: "center",
  },

  benefitsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 10,
  },

  benefit: {
    fontSize: 15,
    color: "#555",
    marginBottom: 10,
    lineHeight: 22,
  },

  inviteButton: {
    backgroundColor: "#2563EB",
    height: 55,
    borderRadius: 15,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    marginTop: 25,
  },

  disabledButton: {
    opacity: 0.5,
  },

  inviteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },
});
