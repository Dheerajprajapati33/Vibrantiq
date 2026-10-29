import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export default function MarriageDetail() {
  const { marriage } = useLocalSearchParams();
  const data = JSON.parse(marriage);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5FF" }}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="chevron-back"
          size={26}
          color="#fff"
          onPress={() => router.back()}
        />
        <Text style={styles.headerTitle}>Marriage Details</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <View style={styles.card}>
          <Text style={styles.title}>{data.FullName || "-"}</Text>
          <Text style={styles.detail}>Gender: {data.Gender || "-"}</Text>
          <Text style={styles.detail}>
            Marital Status: {data.MaritalStatus || "-"}
          </Text>
          <Text style={styles.detail}>Education: {data.Education || "-"}</Text>
          <Text style={styles.detail}>
            Profession: {data.Profession || "-"}
          </Text>
          <Text style={styles.detail}>
            Designation: {data.Designation || "-"}
          </Text>
          <Text style={styles.detail}>
            Business Address: {data.BusinessAddress || "-"}
          </Text>
          <Text style={styles.detail}>
            Monthly Income: {data.MonthlyIncome || "-"}
          </Text>
          <Text style={styles.detail}>
            Date of Birth: {data.DateOfBirth || "-"}
          </Text>
          <Text style={styles.detail}>
            Birth Place: {data.BirthPlace || "-"}
          </Text>
          <Text style={styles.detail}>Birth Time: {data.BirthTime || "-"}</Text>
          <Text style={styles.detail}>Height: {data.Height || "-"}</Text>
          <Text style={styles.detail}>
            Complexion: {data.Complexion || "-"}
          </Text>
          <Text style={styles.detail}>Weight: {data.Weight || "-"}</Text>
          <Text style={styles.detail}>
            Manglik Status: {data.ManglikStatus || "-"}
          </Text>
          <Text style={styles.detail}>Gotra: {data.SelfGotra || "-"}</Text>
          <Text style={styles.detail}>
            Mother Gotra: {data.MotherGotra || "-"}
          </Text>
          <Text style={styles.detail}>Mobile: {data.MobileNumber || "-"}</Text>
          <Text style={styles.detail}>Email: {data.EmailAddress || "-"}</Text>
          <Text style={styles.detail}>Father: {data.FatherName || "-"}</Text>
          <Text style={styles.detail}>Mother: {data.MotherName || "-"}</Text>
          <Text style={styles.detail}>Address: {data.Address || "-"}</Text>
          <Text style={styles.detail}>House #: {data.HouseNumber || "-"}</Text>
          <Text style={styles.detail}>Ward #: {data.WardNumber || "-"}</Text>
          <Text style={styles.detail}>Dalal Area: {data.DalalArea || "-"}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7C3AED",
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 15,
    gap: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginLeft: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 6,
  },
  detail: {
    fontSize: 14,
    color: "#444",
    marginBottom: 4,
  },
});
