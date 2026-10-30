import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";

const ServiceSearch = () => {
  // LGD Hierarchy State
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  // Form values
  const [stateName, setStateName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [tehsilName, setTehsilName] = useState("");

  const [serviceName, setServiceName] = useState("");
  const [serviceProviderName, setServiceProviderName] = useState("");
  const [serviceProviderCenterName, setServiceProviderCenterName] = useState("");

  // Load states on mount
  useEffect(() => {
    let isMounted = true;
    const loadStates = async () => {
      setLoadingStates(true);
      try {
        const list = await fetchStates();
        if (isMounted) setStatesList(list);
      } catch (err) {
        console.error("Failed to load states for service search:", err);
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
    setDistrictName("");
    setSelectedDistrictCode("");
    setDistrictsList([]);
    setTehsilName("");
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
    setDistrictName(foundDistrict ? foundDistrict.name : "");

    // Reset children
    setTehsilName("");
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

  const handleTehsilChange = (selectedTehsil) => {
    setTehsilName(selectedTehsil);
  };

  const handleSearch = () => {
    console.log("SEARCH SERVICE =>", {
      stateName,
      districtName,
      tehsilName,
      serviceName,
      serviceProviderName,
      serviceProviderCenterName,
    });

    /*
      Yaha baad me Search Service API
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

        <Text style={styles.headerTitle}>Search Service</Text>

        <View style={{ width: 28 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Search Service</Text>

        {/* State Picker */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>State Name / राज्य का नाम</Text>
          <View style={styles.pickerBox}>
            {loadingStates ? (
              <View style={styles.loadingBox}>
                <ActivityIndicator size="small" color="#7C3AED" />
                <Text style={styles.loadingText}>Loading States / लोड हो रहा है...</Text>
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
        </View>

        {/* District Picker */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>District Name / जिले का नाम</Text>
          <View style={styles.pickerBox}>
            {loadingDistricts ? (
              <View style={styles.loadingBox}>
                <ActivityIndicator size="small" color="#7C3AED" />
                <Text style={styles.loadingText}>Loading Districts / लोड हो रहा है...</Text>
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
                {districtsList.map((dist) => (
                  <Picker.Item
                    key={dist.code}
                    label={dist.name}
                    value={dist.code}
                  />
                ))}
              </Picker>
            )}
          </View>
        </View>

        {/* Tehsil Picker */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Tehsil Name / तहसील का नाम</Text>
          {selectedDistrictCode && !loadingTehsils && tehsilsList.length === 0 ? (
            <TextInput
              style={styles.input}
              placeholder="Enter Tehsil Name / तहसील दर्ज करें"
              placeholderTextColor="#999"
              value={tehsilName}
              onChangeText={setTehsilName}
            />
          ) : (
            <View style={styles.pickerBox}>
              {loadingTehsils ? (
                <View style={styles.loadingBox}>
                  <ActivityIndicator size="small" color="#7C3AED" />
                  <Text style={styles.loadingText}>Loading Tehsils / लोड हो रहा है...</Text>
                </View>
              ) : (
                <Picker
                  selectedValue={tehsilName}
                  enabled={!!selectedDistrictCode && !loadingTehsils}
                  onValueChange={(val) => handleTehsilChange(val)}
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
          )}
        </View>

        <InputBox
          label="Service Name"
          placeholder="Enter service name"
          value={serviceName}
          setValue={setServiceName}
        />

        <InputBox
          label="Service Provider Name"
          placeholder="Enter service provider name"
          value={serviceProviderName}
          setValue={setServiceProviderName}
        />

        <InputBox
          label="Service Provider Center Name"
          placeholder="Enter service center name"
          value={serviceProviderCenterName}
          setValue={setServiceProviderCenterName}
        />

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={handleSearch}
        >
          <Ionicons name="search-outline" size={20} color="#fff" />
          <Text style={styles.buttonText}>Search Service</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

function InputBox({ label, placeholder, value, setValue }) {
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

export default ServiceSearch;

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
  pickerBox: {
    height: 48,
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
    justifyContent: "center",
  },
  loadingBox: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginLeft: 10,
    fontSize: 14,
    color: "#6B7280",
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
