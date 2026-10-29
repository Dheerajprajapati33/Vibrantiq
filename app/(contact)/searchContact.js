import { Ionicons } from "@expo/vector-icons";

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useState } from "react";

import { router } from "expo-router";

const SearchContact = () => {
  const [organizationName, setOrganizationName] = useState("");

  const [stateName, setStateName] = useState("");

  const [districtName, setDistrictName] = useState("");

  const [tehsilName, setTehsilName] = useState("");

  const handleSearch = () => {
    console.log("SEARCH CONTACT =>", {
      organizationName,
      stateName,
      districtName,
      tehsilName,
    });

    /*
      Yaha baad me SearchContact API
      connect kar denge
    */
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Search Contact</Text>

        <View style={{ width: 28 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Search Organization</Text>

        <InputBox
          label="Organization Name"
          placeholder="Enter organization name"
          value={organizationName}
          setValue={setOrganizationName}
        />

        <InputBox
          label="State Name"
          placeholder="राज्य नाम / State Name"
          value={stateName}
          setValue={setStateName}
        />

        <InputBox
          label="District Name"
          placeholder="जिला नाम / District Name"
          value={districtName}
          setValue={setDistrictName}
        />

        <InputBox
          label="Tehsil Name"
          placeholder="तहसील नाम / Tehsil Name"
          value={tehsilName}
          setValue={setTehsilName}
        />

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handleSearch}
        >
          <Ionicons name="search-outline" size={20} color="#fff" />

          <Text style={styles.buttonText}>Search Organization</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

function InputBox({
  label,

  placeholder,

  value,

  setValue,
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        onChangeText={setValue}
      />
    </View>
  );
}

export default SearchContact;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F8F5FF",
  },

  header: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    paddingHorizontal: 15,

    paddingVertical: 12,
  },

  headerTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: "#000",
  },

  card: {
    backgroundColor: "#fff",

    margin: 15,

    padding: 18,

    borderRadius: 20,

    elevation: 5,
  },

  title: {
    fontSize: 18,

    fontWeight: "700",

    color: "#7C3AED",

    marginBottom: 15,
  },

  inputContainer: {
    marginBottom: 15,
  },

  label: {
    fontSize: 14,

    fontWeight: "600",

    color: "#444",

    marginBottom: 6,
  },

  input: {
    height: 48,

    backgroundColor: "#F1F5F9",

    borderRadius: 12,

    paddingHorizontal: 12,

    borderWidth: 1,

    borderColor: "#E5E7EB",

    color: "#111",
  },

  button: {
    backgroundColor: "#7C3AED",

    height: 50,

    borderRadius: 12,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",

    gap: 8,

    marginTop: 10,
  },

  buttonText: {
    color: "#fff",

    fontSize: 15,

    fontWeight: "700",
  },
});
