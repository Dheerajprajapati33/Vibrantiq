import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useInsertEmployersMutation } from "../../redux/phonebook/phonebook";
import { getCurrentLocationData } from "../../utils/locationHelper";

export default function AddGroupAdmin() {
  // Group Admin Basic Info
  const [adminName, setAdminName] = useState("");
  const [adminPost, setAdminPost] = useState("");
  const [adminNumber, setAdminNumber] = useState("");
  const [adminSelfCode, setAdminSelfCode] = useState("");
  const [adminOrgCode, setAdminOrgCode] = useState("");
  const [upperAuthorityTotal, setUpperAuthorityTotal] = useState("");
  const [upperAuthorityName, setUpperAuthorityName] = useState("");
  const [upperAuthorityPost, setUpperAuthorityPost] = useState("");
  const [lowerAuthorityNos, setLowerAuthorityNos] = useState("");
  const [lowerAuthorityName, setLowerAuthorityName] = useState("");
  const [lowerAuthorityPost, setLowerAuthorityPost] = useState("");

  // Address Info
  const [stateName, setStateName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [pincode, setPincode] = useState("");

  // Local Address
  const [houseNumber, setHouseNumber] = useState("");
  const [alfaNumber, setAlfaNumber] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [googleLocation, setGoogleLocation] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleGetCurrentLocation = async () => {
    setLoadingLocation(true);
    const data = await getCurrentLocationData();
    if (data) {
      setGoogleLocation(data.mapsUrl);
    }
    setLoadingLocation(false);
  };

  const [insertEmployers, { isLoading }] = useInsertEmployersMutation();

  const handleSubmit = async () => {
    try {
      const data = {
        adminName: adminName,
        adminPost: adminPost,
        adminNumber: adminNumber,
        adminSelfCode: adminSelfCode,
        adminOrganizationCode: adminOrgCode,

        upperAuthorityTotalNos: upperAuthorityTotal,
        upperAuthorityName: upperAuthorityName,
        upperAuthorityPost: upperAuthorityPost,

        lowerAuthorityNos: lowerAuthorityNos,
        lowerAuthorityName: lowerAuthorityName,
        lowerAuthorityPost: lowerAuthorityPost,

        stateName: stateName,
        districtName: districtName,
        tehsil: tehsil,
        pinCode: pincode,

        houseNumber: houseNumber,
        alfaNumber: alfaNumber,
        wardNumber: wardNumber,
        googleLocation: googleLocation,
      };

      const response = await insertEmployers(data).unwrap();

      console.log("SUCCESS =>", response);

      alert(response?.Message || "Submitted Successfully");
    } catch (error) {
      console.log("ERROR =>", error);
      alert("Submission Failed");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header – Same style as Add Property */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Group Admin</Text>

        <View style={{ width: 30 }} />
      </View>

      {/* Form */}
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={80}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.content,
              { paddingBottom: 120 }, // ✅ IMPORTANT FIX
            ]}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Group Admin Info</Text>
              <Text style={styles.label}>Admin Name</Text>
              <TextInput
                value={adminName}
                onChangeText={setAdminName}
                placeholder="Enter Admin Name"
                style={styles.input}
              />
              <Text style={styles.label}>Admin Post</Text>
              <TextInput
                value={adminPost}
                onChangeText={setAdminPost}
                placeholder="Enter Admin Post"
                style={styles.input}
              />
              <Text style={styles.label}>Admin Number</Text>
              <TextInput
                value={adminNumber}
                onChangeText={setAdminNumber}
                keyboardType="phone-pad"
                placeholder="Enter Admin Number"
                style={styles.input}
              />
              <Text style={styles.label}>Admin Self Code</Text>
              <TextInput
                value={adminSelfCode}
                onChangeText={setAdminSelfCode}
                placeholder="Enter Admin Self Code"
                style={styles.input}
              />
              <Text style={styles.label}>Admin Organization Code</Text>
              <TextInput
                value={adminOrgCode}
                onChangeText={setAdminOrgCode}
                placeholder="Enter Organization Code"
                style={styles.input}
              />

              <Text style={styles.label}>Admin Organization Name</Text>
              <TextInput
                value={adminOrgCode}
                onChangeText={setAdminOrgCode}
                placeholder="Enter Organization Name"
                style={styles.input}
              />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Group Admin Organization</Text>
              <Text style={styles.label}>Upper Authority Total Nos</Text>
              <TextInput
                value={upperAuthorityTotal}
                onChangeText={setUpperAuthorityTotal}
                placeholder="Enter Upper Authority Total Nos"
                style={styles.input}
              />
              <Text style={styles.label}>Upper Authority Name</Text>
              <TextInput
                value={upperAuthorityName}
                onChangeText={setUpperAuthorityName}
                placeholder="Enter Upper Authority Name"
                style={styles.input}
              />
              <Text style={styles.label}>Upper Authority Post</Text>
              <TextInput
                value={upperAuthorityPost}
                onChangeText={setUpperAuthorityPost}
                placeholder="Enter Upper Authority Post"
                style={styles.input}
              />
              <Text style={styles.label}>Lower Authority Nos</Text>
              <TextInput
                value={lowerAuthorityNos}
                onChangeText={setLowerAuthorityNos}
                placeholder="Enter Lower Authority Nos"
                style={styles.input}
              />
              <Text style={styles.label}>Lower Authority Name</Text>
              <TextInput
                value={lowerAuthorityName}
                onChangeText={setLowerAuthorityName}
                placeholder="Enter Lower Authority Name"
                style={styles.input}
              />
              <Text style={styles.label}>Lower Authority Post</Text>
              <TextInput
                value={lowerAuthorityPost}
                onChangeText={setLowerAuthorityPost}
                placeholder="Enter Lower Authority Post"
                style={styles.input}
              />
            </View>
            {/* Address Section */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Address Details</Text>
              <Text style={styles.label}>State Name</Text>
              <TextInput
                value={stateName}
                onChangeText={setStateName}
                placeholder="Enter State"
                style={styles.input}
              />
              <Text style={styles.label}>District Name</Text>
              <TextInput
                value={districtName}
                onChangeText={setDistrictName}
                placeholder="Enter District"
                style={styles.input}
              />
              <Text style={styles.label}>Tehsil</Text>
              <TextInput
                value={tehsil}
                onChangeText={setTehsil}
                placeholder="Enter Tehsil"
                style={styles.input}
              />
              <Text style={styles.label}>Pin Code</Text>
              <TextInput
                value={pincode}
                onChangeText={setPincode}
                keyboardType="number-pad"
                placeholder="Enter Pin Code"
                style={styles.input}
              />
              <Text style={styles.label}>House Number</Text>
              <TextInput
                value={houseNumber}
                onChangeText={setHouseNumber}
                placeholder="Enter House Number"
                style={styles.input}
              />
              <Text style={styles.label}>Ward Number</Text>
              <TextInput
                value={wardNumber}
                onChangeText={setWardNumber}
                placeholder="Enter Ward Number"
                style={styles.input}
              />

              {/* Landmark */}

              <Text style={styles.label}>Landmark</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Landmark"
                // value={landmark}
                // onChangeText={setLandmark}
              />

              {/* Additionali Address */}

              <Text style={styles.label}>Address 1</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Address 1"
                // value={address1}
                //onChangeText={setAddress1}
              />

              <Text style={styles.label}>Address 2</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Address 2"
                //value={address2}
                //onChangeText={setAddress2}
              />

              <Text style={styles.label}>Address 3</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Address 3"
                // value={address3}
                // onChangeText={setAddress3}
              />

              <View style={styles.locationHeaderRow}>
                <Text style={styles.label}>Google location</Text>

                <TouchableOpacity
                  style={styles.locationBtn}
                  onPress={handleGetCurrentLocation}
                  disabled={loadingLocation}
                >
                  {loadingLocation ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <>
                      <Ionicons name="location" size={15} color="#FFFFFF" />
                      <Text style={styles.locationBtnText}>Use Current</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>

              <TextInput
                style={styles.input}
                placeholder="Enter Google location (or use current)"
                value={googleLocation}
                onChangeText={setGoogleLocation}
              />
            </View>

            {/*   {/* Local Address Section 
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Local Address</Text>
             
              <Text style={styles.label}>Alfa Number</Text>
              <TextInput
                value={alfaNumber}
                onChangeText={setAlfaNumber}
                placeholder="Enter Alfa Number"
                style={styles.input}
              />
             
              <Text style={styles.label}>Google Location</Text>
              <TextInput
                value={googleLocation}
                onChangeText={setGoogleLocation}
                placeholder="Enter Google Location / Coordinates"
                style={styles.input}
              />
            </View> */}
            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.button, { marginBottom: 30 }]}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Submitting..." : "Add Group Admin"}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
    marginLeft: 20,
    marginRight: 20,

    elevation: 5,
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 60,
    paddingHorizontal: 15,
    paddingBottom: 12,
    backgroundColor: "#7C3AED",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 10,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 12,
  },

  backBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 6,
    borderRadius: 10,
  },

  scrollContainer: {
    padding: 20,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginTop: 20,
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: "#F9FAFB",
    fontSize: 15,
    color: "#111",
  },

  searchCard: {
    backgroundColor: "#fff",
    margin: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 5,
  },

  searchButton: {
    backgroundColor: "#7C3AED",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
  },

  searchText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 55,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 15,
    marginLeft: 20,
    marginRight: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: "#F9FAFB",
    marginTop: 5,
  },

  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 10,
  },

  switchText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
  },

  datePicker: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 55,
    justifyContent: "center",
    backgroundColor: "#F9FAFB",
  },

  addContactBtn: {
    backgroundColor: "#7C3AED",
    paddingVertical: 14,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  addContactText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  locationHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
    marginTop: 4,
  },
  locationBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7C3AED",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  locationBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
});
