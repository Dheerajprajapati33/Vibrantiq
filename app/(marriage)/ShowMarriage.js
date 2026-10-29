import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";

import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useShowDealerMutation } from "../../redux/marriage/marriageApi";

export default function ShowMarriage() {
  // Input States
  const [districtName, setDistrictName] = useState("");
  const [tehsilName, setTehsilName] = useState("");

  // Data State
  const [dealers, setDealers] = useState([]);

  // API Hook
  const [showDealer, { isLoading }] = useShowDealerMutation();

  // Search handler
  const handleSearch = async () => {
    if (!districtName && !tehsilName) {
      Alert.alert("Required", "Please enter District Name or Tehsil Name");
      return;
    }

    try {
      const response = await showDealer({
        DistrictName: districtName,
        TehsilName: tehsilName,
      }).unwrap();

      console.log("DEALER RESPONSE =>", response);

      setDealers(response);
    } catch (error) {
      console.log("SHOW DEALER ERROR =>", error);
      Alert.alert("Error", "Failed to fetch dealers");
    }
  };

  // Render each dealer
  const renderDealer = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/dealerDetail",
          params: { dealer: JSON.stringify(item) },
        })
      }
    >
      <Text style={styles.dealerTitle}>Dealer #{item.Id || "-"}</Text>
      <Text style={styles.dealerText}>
        📍 District: {item.DistrictName || "-"}, Tehsil:{" "}
        {item.TehsilName || "-"}
      </Text>
      <Text style={styles.dealerText}>
        👤 Name: {item.GroupAdminName || "-"}
      </Text>
      <Text style={styles.dealerText}>
        📞 Mobile: {item.MobileNumber || "-"}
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
        <Text style={styles.headerTitle}>Dealer Search</Text>
      </View>

      {/* Search Inputs */}
      <ScrollView
        contentContainerStyle={{ padding: 15 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchCard}>
          <Text style={styles.label}>District Name</Text>
          <TextInput
            style={styles.input}
            value={districtName}
            onChangeText={setDistrictName}
            placeholder="Enter District Name"
          />

          <Text style={styles.label}>Tehsil Name</Text>
          <TextInput
            style={styles.input}
            value={tehsilName}
            onChangeText={setTehsilName}
            placeholder="Enter Tehsil Name"
          />

          <TouchableOpacity
            style={styles.searchButton}
            onPress={handleSearch}
            disabled={isLoading}
          >
            <Text style={styles.searchButtonText}>
              {isLoading ? "Searching..." : "Search Dealer"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Dealer List */}
        <FlatList
          data={dealers}
          keyExtractor={(item) =>
            item.Id?.toString() || Math.random().toString()
          }
          renderItem={renderDealer}
          contentContainerStyle={{ paddingBottom: 50 }}
          ListEmptyComponent={() => (
            <View style={{ alignItems: "center", marginTop: 50 }}>
              <Text style={{ color: "#777" }}>No dealers found</Text>
            </View>
          )}
        />
      </ScrollView>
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

  dealerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 8,
  },

  dealerText: {
    fontSize: 14,
    color: "#444",
    marginTop: 4,
  },
});
