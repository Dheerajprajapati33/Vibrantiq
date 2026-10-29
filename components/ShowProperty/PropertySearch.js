import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function PropertySearch({ onSearch, loading }) {
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [SaleRent, setSaleRent] = useState("");

  const handlePress = () => {
    // ❌ VALIDATION (IMPORTANT FIX)
    if (!stateName && !city && !tehsil && !SaleRent) {
      Alert.alert(
        "Required",
        "Please enter State, City or Tehsil before searching",
      );
      return;
    }

    onSearch({
      PropertyState: stateName,
      PropertyCity: city,
      PropertyTehsil: tehsil,
      TypeSaleRent:SaleRent
    });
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
        Search Property
      </Text>

      <TextInput
        placeholder="Enter State"
        value={stateName}
        onChangeText={setStateName}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter City"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter Tehsil"
        value={tehsil}
        onChangeText={setTehsil}
        style={styles.input}
      />
      <TextInput
        placeholder="Enter Type /Sale/Rent/Leas"
        value={SaleRent}
        onChangeText={setSaleRent}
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
          {loading ? "Searching..." : "Search Property"}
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
