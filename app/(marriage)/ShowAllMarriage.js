import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useShowMarriageMutation } from "../../redux/marriage/marriageApi";

export default function ShowAllMarriage() {
  // Input States
  const [District, setDistrict] = useState("");
  const [Gender, setGender] = useState("");
  const [MaritalStatus, setMaritalStatus] = useState("");
  const [Dharam, setDharam] = useState("");
  const [Tehsil, setTehsil] = useState("");

  // Data State
  const [marriages, setMarriages] = useState([]);

  // API Hook
  const [showMarriage, { isLoading }] = useShowMarriageMutation();

  // Search Handler
  const handleSearch = async () => {
    if (!District && !Tehsil && !Gender && !MaritalStatus && !Dharam) {
      Alert.alert("Required", "Please enter at least one filter to search");
      return;
    }

    try {
      const response = await showMarriage({
        District,
        Tehsil,
        Gender,
        MaritalStatus,
        Dharam,
      }).unwrap();

      setMarriages(response);
    } catch (error) {
      console.log("SHOW MARRIAGE ERROR =>", error);
      Alert.alert("Error", "Failed to fetch marriage records");
    }
  };

  // Render Each Marriage Item
  const renderMarriage = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/marriagedetail",
          params: { marriage: JSON.stringify(item) },
        })
      }
    >
      <Text style={styles.nameText}>{item.FullName || "-"}</Text>
      <Text style={styles.detailText}>
        Gender: {item.Gender || "-"} | Marital Status:{" "}
        {item.MaritalStatus || "-"}
      </Text>
      <Text style={styles.detailText}>
        State: {item.State || "-"} | District: {item.District || "-"} | Tehsil:{" "}
        {item.Tehsil || "-"}
      </Text>
      <Text style={styles.detailText}>
        House #: {item.HouseNumber || "-"} | Ward: {item.WardNumber || "-"}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Marriage Records</Text>
      </View>

      {/* Search Inputs */}
      <View style={styles.searchCard}>
        <Text style={styles.label}>District</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter District"
          value={District}
          onChangeText={setDistrict}
        />

        <Text style={styles.label}>Tehsil</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Tehsil"
          value={Tehsil}
          onChangeText={setTehsil}
        />

        <Text style={styles.label}>Gender</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Gender"
          value={Gender}
          onChangeText={setGender}
        />

        <Text style={styles.label}>Marital Status</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Marital Status"
          value={MaritalStatus}
          onChangeText={setMaritalStatus}
        />

        <Text style={styles.label}>Dharam</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Dharam"
          value={Dharam}
          onChangeText={setDharam}
        />

        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          disabled={isLoading}
        >
          <Text style={styles.searchButtonText}>
            {isLoading ? "Searching..." : "Search Marriage"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Results List */}
      <FlatList
        data={marriages}
        keyExtractor={(item) => item.Id?.toString() || Math.random().toString()}
        renderItem={renderMarriage}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: "#777" }}>No marriage records found</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5FF" },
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
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 12,
  },
  searchCard: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 5,
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 5,
    fontSize: 15,
    backgroundColor: "#F9FAFB",
  },
  searchButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 15,
  },
  searchButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 20,
    elevation: 5,
  },
  nameText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: "#444",
    marginTop: 2,
  },
});
// 🔹 Styles
/* const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5FF" },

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
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  searchCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    elevation: 5,
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    color: "#374151",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 5,
    fontSize: 15,
    backgroundColor: "#F9FAFB",
  },

  searchButton: {
    backgroundColor: "#7C3AED",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginTop: 15,
  },

  searchButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    marginBottom: 15,
    borderRadius: 20,
    elevation: 5,
  },

  nameText: {
    fontWeight: "700",
    color: "#7C3AED",
    fontSize: 18,
    marginBottom: 5,
  },

  detailText: {
    fontSize: 14,
    color: "#444",
    marginTop: 2,
  },
});
 */
