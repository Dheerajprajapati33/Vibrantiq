import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import PropertyList from "../../components/ShowProperty/PropertyList";
import PropertySearch from "../../components/ShowProperty/PropertySearch";
import { useShowAllPropertiesMutation } from "../../redux/property/propertyApi";

export default function ShowProperty() {
  const [properties, setProperties] = useState([]);

  const [showAllProperties, { isLoading }] = useShowAllPropertiesMutation();

  const handleSearch = async (filters) => {
    try {
      const response = await showAllProperties(filters).unwrap();
      setProperties(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Property Search</Text>
      </View>

      {/* SEARCH COMPONENT */}
      <PropertySearch onSearch={handleSearch} loading={isLoading} />

      {/* LIST COMPONENT */}
      <PropertyList
        data={properties}
        onPress={(item) =>
          router.push({
            pathname: "/PropertyDetail",
            params: {
              property: JSON.stringify(item),
            },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5FF" },

  header: {
    backgroundColor: "#7C3AED",
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },
});
