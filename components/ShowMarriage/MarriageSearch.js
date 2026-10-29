import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function MarriageSearch({ onSearch, loading }) {
  const [district, setDistrict] = useState("");
  const [tehsil, setTehsil] = useState("");

  const handlePress = () => {
    if (!district && !tehsil) {
      Alert.alert(
        "Required",
        "Please enter District or Tehsil before searching"
      );
      return;
    }

    onSearch({ DistrictName: district, TehsilName: tehsil });
  };

  return (
    <View
      style={{
        backgroundColor: "#fff",
        margin: 15,
        padding: 15,
        borderRadius: 15,
        elevation: 5,
      }}
    >
      <Text style={{ fontWeight: "700", marginBottom: 10 }}>
        Search Marriage Records
      </Text>

      <TextInput
        placeholder="Enter District"
        value={district}
        onChangeText={setDistrict}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Tehsil"
        value={tehsil}
        onChangeText={setTehsil}
        style={styles.input}
      />

      <TouchableOpacity
        onPress={handlePress}
        style={{
          backgroundColor: "#7C3AED",
          padding: 12,
          borderRadius: 10,
          marginTop: 15,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          {loading ? "Searching..." : "Search Marriage"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = {
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
};