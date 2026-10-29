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
import { useShowSelfPropertiesMutation } from "../../redux/property/propertyApi";

export default function Property() {
  const [properties, setProperties] = useState([]);
  const [showSelfProperties] = useShowSelfPropertiesMutation();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const phone = await AsyncStorage.getItem("userPhone");
        if (!phone) return;

        const response = await showSelfProperties({ Phone: phone }).unwrap();
        //console.log("MY PROPERTIES =>", response);

        setProperties(response);
      } catch (err) {
        console.log("SHOW SELF PROPERTY ERROR =>", err);
      }
    };

    fetchProperties();
  }, []);

  const renderProperty = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/PropertyDetail",
          params: { property: JSON.stringify(item) },
        })
      }
    >
      <Text style={styles.propertyId}>Property #{item.Id || "-"}</Text>
      <Text style={styles.propertyText}>
        📍 State: {item.PropertyState || "-"}, City: {item.PropertyCity || "-"}
      </Text>
      <Text style={styles.propertyText}>
        🏠 Type: {item.NatureOfProperty || "-"}
      </Text>
      <Text style={styles.propertyText}>
        📐 Area: {item.PropertyTotalArea || "-"}
      </Text>
      {item.PropertyImage ? (
        <Text style={styles.propertyText}>
          🖼 Image URL: {item.PropertyImage}
        </Text>
      ) : (
        <Text style={styles.propertyText}>🖼 No Image</Text>
      )}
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

        <Text style={styles.headerTitle}>My Property Records</Text>

        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={properties}
        keyExtractor={(item) => item.Id?.toString() || Math.random().toString()}
        renderItem={renderProperty}
        contentContainerStyle={{ padding: 15, paddingBottom: 30 }}
        ListEmptyComponent={() => (
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: "#777" }}>No properties found</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    marginBottom: 15,
    borderRadius: 20,
    elevation: 6,
  },
  propertyId: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 8,
  },
  propertyText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "transparent",
  },
  backButton: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
    marginTop: 10,
  },
  headerTitle: {
    color: "#040404",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 10,
  },
});
