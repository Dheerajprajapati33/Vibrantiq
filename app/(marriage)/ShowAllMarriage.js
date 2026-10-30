import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";
import { useShowMarriageMutation } from "../../redux/marriage/marriageApi";

export default function ShowAllMarriage() {
  // LGD Hierarchy State
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  // Input States
  const [stateName, setStateName] = useState("");
  const [District, setDistrict] = useState("");
  const [Tehsil, setTehsil] = useState("");
  const [Gender, setGender] = useState("");
  const [MaritalStatus, setMaritalStatus] = useState("");
  const [Dharam, setDharam] = useState("");

  // Load states on mount
  useEffect(() => {
    let isMounted = true;
    const loadStates = async () => {
      setLoadingStates(true);
      try {
        const list = await fetchStates();
        if (isMounted) setStatesList(list);
      } catch (err) {
        console.error("Failed to load states:", err);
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
    setDistrict("");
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
    setDistrict(foundDistrict ? foundDistrict.name : "");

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

  const handleTehsilChange = (selectedTehsilName) => {
    setTehsil(selectedTehsilName);
  };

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
        {/* State Picker */}
        <Text style={styles.label}>State / राज्य</Text>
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

        {/* District Picker */}
        <Text style={styles.label}>District / जिला</Text>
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
        <Text style={styles.label}>Tehsil / तहसील</Text>
        {selectedDistrictCode && !loadingTehsils && tehsilsList.length === 0 ? (
          <TextInput
            style={styles.input}
            placeholder="Enter Tehsil / तहसील दर्ज करें"
            value={Tehsil}
            onChangeText={setTehsil}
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
                selectedValue={Tehsil}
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
  pickerBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 5,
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
  pickerBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginTop: 5,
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
