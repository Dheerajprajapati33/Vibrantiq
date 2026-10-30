import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";

export default function PropertySearch({ onSearch, loading }) {
  // LGD Dropdown states
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  // Form search values sent to backend
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [SaleRent, setSaleRent] = useState("");

  // Load initial states
  useEffect(() => {
    let isMounted = true;
    const loadStates = async () => {
      setLoadingStates(true);
      try {
        const list = await fetchStates();
        if (isMounted) setStatesList(list);
      } catch (err) {
        console.error("Failed to load states for search:", err);
      } finally {
        if (isMounted) setLoadingStates(false);
      }
    };
    loadStates();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleStateChange = async (stateCode) => {
    setSelectedStateCode(stateCode);
    const foundState = statesList.find((s) => String(s.code) === String(stateCode));
    setStateName(foundState ? foundState.name : "");

    // Reset children
    setCity("");
    setSelectedDistrictCode("");
    setDistrictsList([]);
    setTehsil("");
    setTehsilsList([]);

    if (stateCode) {
      setLoadingDistricts(true);
      try {
        const dList = await fetchDistricts(stateCode);
        setDistrictsList(dList);
      } catch (err) {
        console.error("Failed to load districts:", err);
      } finally {
        setLoadingDistricts(false);
      }
    }
  };

  const handleDistrictChange = async (distCode) => {
    setSelectedDistrictCode(distCode);
    const foundDistrict = districtsList.find((d) => String(d.code) === String(distCode));
    setCity(foundDistrict ? foundDistrict.name : "");

    // Reset children
    setTehsil("");
    setTehsilsList([]);

    if (distCode) {
      setLoadingTehsils(true);
      try {
        const tList = await fetchSubdistricts(distCode);
        setTehsilsList(tList);
      } catch (err) {
        console.error("Failed to load tehsils:", err);
      } finally {
        setLoadingTehsils(false);
      }
    }
  };

  const handlePress = () => {
    if (!stateName && !city && !tehsil && !SaleRent) {
      Alert.alert(
        "Required",
        "Please select State, District, Tehsil or Type before searching"
      );
      return;
    }

    onSearch({
      PropertyState: stateName,
      PropertyCity: city,
      PropertyTehsil: tehsil,
      TypeSaleRent: SaleRent,
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Search Property</Text>

      {/* State Picker */}
      <View style={styles.pickerBox}>
        {loadingStates ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#7C3AED" />
            <Text style={styles.loadingText}>Loading States...</Text>
          </View>
        ) : (
          <Picker
            selectedValue={selectedStateCode}
            onValueChange={(val) => handleStateChange(val)}
          >
            <Picker.Item label="Select State / राज्य चुनें" value="" />
            {statesList.map((state) => (
              <Picker.Item key={state.code} label={state.name} value={state.code} />
            ))}
          </Picker>
        )}
      </View>

      {/* District / City Picker */}
      <View style={styles.pickerBox}>
        {loadingDistricts ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#7C3AED" />
            <Text style={styles.loadingText}>Loading Districts...</Text>
          </View>
        ) : (
          <Picker
            selectedValue={selectedDistrictCode}
            enabled={!!selectedStateCode && !loadingDistricts}
            onValueChange={(val) => handleDistrictChange(val)}
          >
            <Picker.Item
              label={
                selectedStateCode
                  ? "Select District / जिला चुनें"
                  : "First select state / पहले राज्य चुनें"
              }
              value=""
            />
            {districtsList.map((district) => (
              <Picker.Item
                key={district.code}
                label={district.name}
                value={district.code}
              />
            ))}
          </Picker>
        )}
      </View>

      {/* Tehsil Picker */}
      <View style={styles.pickerBox}>
        {loadingTehsils ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="small" color="#7C3AED" />
            <Text style={styles.loadingText}>Loading Tehsils...</Text>
          </View>
        ) : (
          <Picker
            selectedValue={tehsil}
            enabled={!!selectedDistrictCode && !loadingTehsils}
            onValueChange={(val) => setTehsil(val)}
          >
            <Picker.Item
              label={
                selectedDistrictCode
                  ? (tehsilsList.length > 0 ? "Select Tehsil / तहसील चुनें" : "No Tehsils Found")
                  : "First select district / पहले जिला चुनें"
              }
              value=""
            />
            {tehsilsList.map((t) => (
              <Picker.Item
                key={t.code || t.name}
                label={t.name}
                value={t.name}
              />
            ))}
          </Picker>
        )}
      </View>

      <TextInput
        placeholder="Enter Type / Sale / Rent / Lease"
        value={SaleRent}
        onChangeText={setSaleRent}
        style={styles.input}
      />

      <TouchableOpacity
        onPress={handlePress}
        style={styles.searchButton}
      >
        <Text style={styles.searchButtonText}>
          {loading ? "Searching..." : "Search Property"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 5,
  },
  title: {
    fontWeight: "700",
    marginBottom: 5,
    fontSize: 16,
  },
  pickerBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    marginTop: 10,
    overflow: "hidden",
  },
  loadingBox: {
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginLeft: 10,
    color: "#666",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  searchButton: {
    backgroundColor: "#7C3AED",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },
  searchButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
