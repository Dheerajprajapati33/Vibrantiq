import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShowSelfMarriageMutation } from "../../redux/marriage/marriageApi";
export default function Marriage() {
  const [marriages, setMarriages] = useState([]);
  const [showSelfMarriage, { isLoading }] = useShowSelfMarriageMutation();

  // ✅ Fetch user's phone and get marriage records
  useEffect(() => {
    const fetchMarriages = async () => {
      try {
        const phone = await AsyncStorage.getItem("userPhone");
        if (!phone) return;

        const response = await showSelfMarriage({ Phone: phone }).unwrap();
        //console.log("SELF MARRIAGES =>", response);

        setMarriages(response);
      } catch (err) {
        console.log("SHOW SELF MARRIAGE ERROR =>", err);
      }
    };

    fetchMarriages();
  }, []);

  // ✅ Render each marriage record
  const renderMarriage = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/MarriageDetail",
          params: { marriage: JSON.stringify(item) },
        })
      }
    >
      <Text style={styles.nameText}>{item.FullName || "-"}</Text>

      <Text style={styles.detailText}>
        Gender: {item.Gender || "-"}, Marital Status:{" "}
        {item.MaritalStatus || "-"}
      </Text>

      <Text style={styles.detailText}>
        District: {item.District || "-"}, Tehsil: {item.Tehsil || "-"}
      </Text>

      <Text style={styles.detailText}>Phone: {item.Phone || "-"}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={28} color="#040404" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Marrage Records</Text>

        <View style={{ width: 40 }} />
      </View>

      {/* List */}
      <FlatList
        data={marriages}
        keyExtractor={(item) => item.Id?.toString() || Math.random().toString()}
        renderItem={renderMarriage}
        contentContainerStyle={{ padding: 15, paddingBottom: 50 }}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: "#777" }}>No marriage records found</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5FF" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "transparent",
  },

  backText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  headerTitle: {
    color: "#040404",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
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
    fontSize: 16,
    color: "#7C3AED",
  },

  detailText: {
    fontSize: 14,
    color: "#444",
    marginTop: 6,
  },
  backButton: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
});
