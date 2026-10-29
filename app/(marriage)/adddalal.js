import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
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
import { useInsertDealerMutation } from "../../redux/marriage/marriageApi";

export default function AddDalal() {
  const [insertDealer, { isLoading }] = useInsertDealerMutation();
  // 🔹 Group Admin Details
  const [groupAdminName, setGroupAdminName] = useState("");
  const [groupAdminWork, setGroupAdminWork] = useState("");
  const [groupAdminMobile, setGroupAdminMobile] = useState("");
  const [groupAdminJati, setGroupAdminJati] = useState("");
  const [groupAdminUpJati, setGroupAdminUpJati] = useState("");
  const [groupAdminDharam, setGroupAdminDharam] = useState("");
  const [samatiName, setSamatiName] = useState("");
  const [samatiJila, setSamatiJila] = useState("");
  const [groupAdminPosition, setGroupAdminPosition] = useState("");
  const [samatiRegistrationNo, setSamatiRegistrationNo] = useState("");
  const [establishYear, setEstablishYear] = useState("");

  // 🔹 Personal Details
  const [stateName, setStateName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [tehsilName, setTehsilName] = useState("");
  const [pinCode, setPinCode] = useState("");

  // 🔹 Local Address
  const [houseNumber, setHouseNumber] = useState("");
  const [alfaNumber, setAlfaNumber] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [googleLocation, setGoogleLocation] = useState("");

  const handleSubmit = async () => {
    try {
      // 🔹 Build payload
      const data = {
        groupAdminName,
        groupAdminWork,
        mobileNumber: groupAdminMobile,
        jati: groupAdminJati,
        upJati: groupAdminUpJati,
        dharam: groupAdminDharam,
        samatiName,
        samatiRegistrationJila: samatiJila,
        groupAdminPosition,
        samatiRegistrationNumber: samatiRegistrationNo,
        establishYear,
        stateName,
        districtName,
        tehsilName,
        pinCode,
        houseNumber,
        alfaNumber,
        wardNumber,
        googleLocation,
      };

      // 🔹 Call the API
      const response = await insertDealer(data).unwrap();

      console.log("INSERT DEALER RESPONSE =>", response);

      if (response?.Message === "Inserted Successfully") {
        alert("Group Admin added successfully!");
      } else {
        alert(response?.Message || "Failed to add Group Admin");
      }
    } catch (error) {
      console.log("INSERT DEALER ERROR =>", error);
      alert("Error submitting Group Admin details");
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
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Group Admin Details Card */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Group Admin Details</Text>

              <Text style={styles.label}>Group Admin Name</Text>
              <TextInput
                value={groupAdminName}
                onChangeText={setGroupAdminName}
                placeholder="Enter Group Admin Name"
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Work</Text>
              <TextInput
                value={groupAdminWork}
                onChangeText={setGroupAdminWork}
                placeholder="Enter Work"
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Mobile Number</Text>
              <TextInput
                value={groupAdminMobile}
                onChangeText={setGroupAdminMobile}
                placeholder="Enter Mobile Number"
                keyboardType="phone-pad"
                maxLength={10}
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Jati</Text>
              <TextInput
                value={groupAdminJati}
                onChangeText={setGroupAdminJati}
                placeholder="Enter Jati"
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Up Jati</Text>
              <TextInput
                value={groupAdminUpJati}
                onChangeText={setGroupAdminUpJati}
                placeholder="Enter Up Jati"
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Dharam</Text>
              <TextInput
                value={groupAdminDharam}
                onChangeText={setGroupAdminDharam}
                placeholder="Enter Dharam"
                style={styles.input}
              />

              <Text style={styles.label}>Samati Name</Text>
              <TextInput
                value={samatiName}
                onChangeText={setSamatiName}
                placeholder="Enter Samati Name"
                style={styles.input}
              />

              <Text style={styles.label}>Samati Registration Jila</Text>
              <TextInput
                value={samatiJila}
                onChangeText={setSamatiJila}
                placeholder="Enter Samati Jila"
                style={styles.input}
              />

              <Text style={styles.label}>Group Admin Position</Text>
              <TextInput
                value={groupAdminPosition}
                onChangeText={setGroupAdminPosition}
                placeholder="Enter Position"
                style={styles.input}
              />

              <Text style={styles.label}>Samati Registration Number</Text>
              <TextInput
                value={samatiRegistrationNo}
                onChangeText={setSamatiRegistrationNo}
                placeholder="Enter Registration Number"
                style={styles.input}
              />

              <Text style={styles.label}>Establish Year</Text>
              <TextInput
                value={establishYear}
                onChangeText={setEstablishYear}
                placeholder="Enter Year"
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
            {/* 🔹 Personal Location & Local Address */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Personal Location</Text>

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

              <Text style={styles.label}>Tehsil Name</Text>
              <TextInput
                value={tehsilName}
                onChangeText={setTehsilName}
                placeholder="Enter Tehsil"
                style={styles.input}
              />

              <Text style={styles.label}>Pin Code</Text>
              <TextInput
                value={pinCode}
                onChangeText={setPinCode}
                placeholder="Enter Pin Code"
                keyboardType="numeric"
                style={styles.input}
              />

              <Text style={styles.label}>House Number</Text>
              <TextInput
                value={houseNumber}
                onChangeText={setHouseNumber}
                placeholder="Enter House Number"
                style={styles.input}
              />

              <Text style={styles.label}>Alfa Number</Text>
              <TextInput
                value={alfaNumber}
                onChangeText={setAlfaNumber}
                placeholder="Enter Alfa Number"
                style={styles.input}
              />

              <Text style={styles.label}>Ward Number</Text>
              <TextInput
                value={wardNumber}
                onChangeText={setWardNumber}
                placeholder="Enter Ward Number"
                style={styles.input}
              />

              <Text style={styles.label}>Google Location</Text>
              <TextInput
                value={googleLocation}
                onChangeText={setGoogleLocation}
                placeholder="Enter Google Location"
                style={styles.input}
              />
            </View>

            {/* 🔹 Add Group Admin Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleSubmit} // ✅ Connect the handler
              disabled={isLoading} // Optional: disables button while submitting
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
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContainer: {
    flexGrow: 1,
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

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#6D28D9",
  },

  hindiTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#8B5CF6",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 25,

    shadowColor: "#6D28D9",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    height: 56,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
  },

  pickerBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
    overflow: "hidden",
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 58,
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
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },

  switchText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
  },
});
