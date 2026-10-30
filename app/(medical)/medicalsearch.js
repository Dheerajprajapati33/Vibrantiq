import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";

const MedicalSearch = () => {
  // LGD Hierarchy State
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  // Location states
  const [stateName, setStateName] = useState("");
  const [district, setDistrict] = useState("");
  const [tehsil, setTehsil] = useState("");

  // Load states on mount
  useEffect(() => {
    let isMounted = true;
    const loadStates = async () => {
      setLoadingStates(true);
      try {
        const list = await fetchStates();
        if (isMounted) setStatesList(list);
      } catch (err) {
        console.error("Failed to load states for medical search:", err);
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

  // Search option states
  const [searchOption, setSearchOption] = useState("specialist");

  // Dynamic field states
  const [specialist, setSpecialist] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [clinicName, setClinicName] = useState("");

  const searchOptions = [
    {
      id: "specialist",
      title: "Specialist",
    },
    {
      id: "doctor",
      title: "Doctor Name",
    },
    {
      id: "clinic",
      title: "Clinic Name",
    },
  ];

  const handleSelectSpecialist = () => {
    /*
      Yahan specialist dropdown, modal ya bottom sheet open kar sakte ho.

      Testing ke liye:
      setSpecialist("Cardiologist");
    */

    console.log("Open Specialist Dropdown");
  };

  const handleSearch = () => {
    const searchData = {
      stateName,
      district,
      tehsil,
      searchOption,
      specialist: searchOption === "specialist" ? specialist : "",
      doctorName: searchOption === "doctor" ? doctorName : "",
      clinicName: searchOption === "clinic" ? clinicName : "",
    };

    console.log("Medical Search Data:", searchData);

    // Yahan medical search API call kar sakte ho
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Search Medical</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Location Section - Ab sabse upar */}
          <View style={styles.searchCard}>
            <Text style={styles.cardHeading}>
              Location Detail / स्थान विवरण
            </Text>

            {/* State Picker */}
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

            {/* District Picker */}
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

            {/* Tehsil Picker */}
            <Text style={styles.label}>Tehsil Name / तहसील का नाम</Text>
            {selectedDistrictCode && !loadingTehsils && tehsilsList.length === 0 ? (
              <TextInput
                style={[styles.input, styles.lastInput]}
                placeholder="Enter Tehsil Name / तहसील दर्ज करें"
                placeholderTextColor="#9CA3AF"
                value={tehsil}
                onChangeText={setTehsil}
              />
            ) : (
              <View style={[styles.pickerBox, styles.lastInput]}>
                {loadingTehsils ? (
                  <View style={styles.loadingBox}>
                    <ActivityIndicator size="small" color="#7C3AED" />
                    <Text style={styles.loadingText}>Loading Tehsils / लोड हो रहा है...</Text>
                  </View>
                ) : (
                  <Picker
                    selectedValue={tehsil}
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

          {/* Search Option Card */}
          <View style={styles.optionCard}>
            <Text style={styles.sectionTitle}>
              Search Option / खोज का प्रकार
            </Text>

            {searchOptions.map((item) => {
              const isSelected = searchOption === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.8}
                  style={[
                    styles.optionButton,
                    isSelected && styles.selectedOptionButton,
                  ]}
                  onPress={() => setSearchOption(item.id)}
                >
                  <View
                    style={[
                      styles.radioOuter,
                      isSelected && styles.selectedRadioOuter,
                    ]}
                  >
                    {isSelected && <View style={styles.radioInner} />}
                  </View>

                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.selectedOptionText,
                    ]}
                  >
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}

            {/* Specialist Field */}
            {searchOption === "specialist" && (
              <View style={styles.dynamicField}>
                <Text style={styles.sectionTitle}>
                  Specialist Category / विशेषज्ञ श्रेणी
                </Text>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.dropdown}
                  onPress={handleSelectSpecialist}
                >
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.dropdownText,
                      !specialist && styles.placeholderText,
                    ]}
                  >
                    {specialist || "Select Specialist"}
                  </Text>

                  <Ionicons name="chevron-down" size={22} color="#64748B" />
                </TouchableOpacity>
              </View>
            )}

            {/* Doctor Name Field */}
            {searchOption === "doctor" && (
              <View style={styles.dynamicField}>
                <Text style={styles.sectionTitle}>
                  Doctor Name / डॉक्टर का नाम
                </Text>

                <TextInput
                  style={styles.optionInput}
                  placeholder="Enter Doctor Name"
                  placeholderTextColor="#9CA3AF"
                  value={doctorName}
                  onChangeText={setDoctorName}
                />
              </View>
            )}

            {/* Clinic Name Field */}
            {searchOption === "clinic" && (
              <View style={styles.dynamicField}>
                <Text style={styles.sectionTitle}>
                  Clinic Name / क्लिनिक का नाम
                </Text>

                <TextInput
                  style={styles.optionInput}
                  placeholder="Enter Clinic Name"
                  placeholderTextColor="#9CA3AF"
                  value={clinicName}
                  onChangeText={setClinicName}
                />
              </View>
            )}
          </View>

          {/* Search Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.searchButton}
            onPress={handleSearch}
          >
            <Ionicons name="search-outline" size={21} color="#FFFFFF" />

            <Text style={styles.searchButtonText}>Search Medical</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MedicalSearch;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7C3AED",
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 15,
  },

  backButton: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 8,
  },

  scrollContent: {
    paddingBottom: 40,
  },

  searchCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: 18,
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E9D5FF",

    elevation: 3,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  cardHeading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginTop: 16,
    marginBottom: 10,
  },

  input: {
    minHeight: 60,
    borderWidth: 1,
    borderColor: "#E6DCEC",
    borderRadius: 17,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },

  pickerBox: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: "#E6DCEC",
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    justifyContent: "center",
    marginBottom: 4,
  },

  loadingBox: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  loadingText: {
    marginLeft: 10,
    fontSize: 15,
    color: "#6B7280",
  },

  lastInput: {
    marginBottom: 2,
  },

  optionCard: {
    backgroundColor: "#FCF9FF",
    marginHorizontal: 16,
    marginTop: 20,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#ECDFFF",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },

  optionButton: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "#E4DDE8",
    backgroundColor: "#FFFFFF",
  },

  selectedOptionButton: {
    borderColor: "#7C3AED",
    backgroundColor: "#FCF8FF",
  },

  radioOuter: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1.4,
    borderColor: "#828282",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  selectedRadioOuter: {
    borderColor: "#7C3AED",
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#7C3AED",
  },

  optionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#17335C",
  },

  selectedOptionText: {
    color: "#6D28D9",
  },

  dynamicField: {
    marginTop: 8,
  },

  dropdown: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: "#E4DDE8",
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownText: {
    flex: 1,
    marginRight: 10,
    fontSize: 16,
    color: "#111827",
  },

  placeholderText: {
    color: "#111827",
  },

  optionInput: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: "#E4DDE8",
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    fontSize: 16,
    color: "#111827",
  },

  searchButton: {
    minHeight: 56,
    marginHorizontal: 16,
    marginTop: 22,
    marginBottom: 20,
    backgroundColor: "#7C3AED",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  searchButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 9,
  },
});
