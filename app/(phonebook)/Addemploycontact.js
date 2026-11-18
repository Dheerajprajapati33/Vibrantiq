import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useInsertEmployeeMutation } from "../../redux/phonebook/phonebook";
import { getCurrentLocationData } from "../../utils/locationHelper";

export default function AddEmployContact() {
  const [stateName, setStateName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [pincode, setPincode] = useState("");

  const [houseNumber, setHouseNumber] = useState("");
  const [alfaNumber, setAlfaNumber] = useState("");
  const [wardNumber, setWardNumber] = useState("");
  const [landmark, setLandmark] = useState("");
  const [googleLocation, setGoogleLocation] = useState("");

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [officeName, setOfficeName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [officeEmail, setOfficeEmail] = useState("");
  const [post, setPost] = useState("");
  const [postingDate, setPostingDate] = useState("");

  const [qualification, setQualification] = useState("");
  const [serviceDetail, setServiceDetail] = useState("");
  const [selfOrgName, setSelfOrgName] = useState("");
  const [selfOrgEmail, setSelfOrgEmail] = useState("");
  const [selfOrgWork, setSelfOrgWork] = useState("");
  const [contactOption, setContactOption] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);

  const getGoogleLocation = async () => {
    setLoadingLocation(true);
    const data = await getCurrentLocationData();
    if (data) {
      setLatitude(data.latitude.toString());
      setLongitude(data.longitude.toString());
      setGoogleLocation(data.mapsUrl);
    }
    setLoadingLocation(false);
  };

  const [insertEmployee, { isLoading }] = useInsertEmployeeMutation();

  const handleSubmit = async () => {
    const data = {
      stateName,
      districtName, // ✅ correct
      tehsil: tehsil, // ✅ correct
      pincode,
      houseNumber,
      alfaNumber,
      wardNumber,
      landmark,
      latitude, // make sure these variables exist
      longitude,
      googleAddress: googleLocation, // map state variable
      name: officeName, // map state variable
      fatherName,
      email: officeEmail,
      post,
      postingDate,
      qualification,
      serviceType: serviceDetail,
      organizationName: selfOrgName,
      organizationEmail: selfOrgEmail,
      organizationWork: selfOrgWork,
      contactMode: contactOption,
    };

    try {
      const response = await insertEmployee(data).unwrap();
      console.log("INSERT RESPONSE =>", response);
      alert("Employee Added Successfully!");
    } catch (error) {
      console.log("INSERT ERROR =>", error);
      alert("Error adding employee");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Employee</Text>

        <View style={{ width: 30 }} />
      </View>

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Address Section */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>
                Address Details / पता विवरण
              </Text>

              <Text style={styles.label}>State Name / राज्य</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={stateName}
                  onValueChange={(value) => setStateName(value)}
                >
                  <Picker.Item label="Select State" value="" />
                  <Picker.Item label="Delhi" value="Delhi" />
                  <Picker.Item label="Bihar" value="Bihar" />
                  <Picker.Item label="Maharashtra" value="Maharashtra" />
                  {/* Add aur states yaha */}
                </Picker>
              </View>

              <Text style={styles.label}>District / जिला</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={districtName}
                  onValueChange={(value) => setDistrictName(value)}
                >
                  <Picker.Item label="Select District" value="" />
                  <Picker.Item label="Dwarka" value="Dwarka" />
                  <Picker.Item label="Siwan" value="Siwan" />
                  <Picker.Item label="Mumbai" value="Mumbai" />
                  {/* Add aur districts yaha */}
                </Picker>
              </View>

              <Text style={styles.label}>Tehsil / तहसील</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={tehsil}
                  onValueChange={(value) => setTehsil(value)}
                >
                  <Picker.Item label="Select Tehsil" value="" />
                  <Picker.Item label="Tehsil 1" value="Tehsil 1" />
                  <Picker.Item label="Tehsil 2" value="Tehsil 2" />
                  {/* Add aur tehsils yaha */}
                </Picker>
              </View>

              <Text style={styles.label}>Pincode / पिनकोड</Text>
              <TextInput
                value={pincode}
                onChangeText={setPincode}
                placeholder="Enter Pincode"
                keyboardType="number-pad"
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
                  onPress={getGoogleLocation}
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

            {/* Office / Organization Address */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Employee Detail</Text>

              <Text style={styles.label}>Name</Text>
              <TextInput
                value={officeName}
                onChangeText={setOfficeName}
                placeholder="Enter Name"
                style={styles.input}
              />

              <Text style={styles.label}>Father Name</Text>
              <TextInput
                value={fatherName}
                onChangeText={setFatherName}
                placeholder="Enter Father Name"
                style={styles.input}
              />

              <Text style={styles.label}>Email</Text>
              <TextInput
                value={officeEmail}
                onChangeText={setOfficeEmail}
                placeholder="Enter Email"
                keyboardType="email-address"
                style={styles.input}
              />

              <Text style={styles.label}>Post</Text>
              <TextInput
                value={post}
                onChangeText={setPost}
                placeholder="Enter Post"
                style={styles.input}
              />

              <Text style={styles.label}>Posting Date</Text>
              <TextInput
                value={postingDate}
                onChangeText={setPostingDate}
                placeholder="Select Date"
                style={styles.input}
              />

              <Text style={styles.label}>Select Qualification</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={qualification}
                  onValueChange={(value) => setQualification(value)}
                >
                  <Picker.Item label="10th" value="10th" />
                  <Picker.Item label="12th" value="12th" />
                  <Picker.Item label="Graduate" value="Graduate" />
                  <Picker.Item label="Post Graduate" value="Post Graduate" />
                </Picker>
              </View>

              <Text style={styles.label}>Select Service Type</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={serviceDetail}
                  onValueChange={(value) => setServiceDetail(value)}
                >
                  <Picker.Item label="Government" value="Government" />
                  <Picker.Item label="Private" value="Private" />
                  <Picker.Item label="Self" value="Self" />
                </Picker>
              </View>
            </View>

            {/* Self Organization */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Self Organization Details</Text>

              <Text style={styles.label}>Organization Code</Text>
              <TextInput
                //value={postingDate}
                //onChangeText={setPostingDate}
                placeholder="Organization Code"
                style={styles.input}
              />
            </View>

            {/* Contact Option */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Contact Option</Text>

              <Text style={styles.label}>Select Contact Mode</Text>
              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={contactOption}
                  onValueChange={(value) => setContactOption(value)}
                >
                  <Picker.Item label="Only Chat" value="Chat" />
                  <Picker.Item label="Only Call" value="Call" />
                  <Picker.Item label="Both" value="Both" />
                </Picker>
              </View>
            </View>

            {/* Add Contact Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleSubmit}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Adding..." : "Add Contact"}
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
    backgroundColor: "#F3E8FF",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  header: {
    backgroundColor: "#7C3AED",
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 10,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginLeft: 12,
  },

  backBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 6,
    borderRadius: 10,
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginTop: 10,
    marginBottom: 6,
  },

  input: {
    height: 50,
    backgroundColor: "#F3E8FF",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#D8B4FE",
  },

  pickerBox: {
    borderWidth: 1,
    borderColor: "#D8B4FE",
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 5,
    marginBottom: 10,
  },

  searchButton: {
    backgroundColor: "#7C3AED",
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },

  searchText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#7C3AED",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    elevation: 5,
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 10,
  },

  switchText: {
    fontSize: 14,
    color: "#374151",
    fontWeight: "600",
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
