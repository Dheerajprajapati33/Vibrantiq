import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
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
import { useUpdateMarriageMutation } from "../../redux/marriage/marriageApi";

export default function MarriageDetail() {
  const { marriage } = useLocalSearchParams();
  const data = JSON.parse(marriage);

  // ✅ State hooks for each field
  const [fullName, setFullName] = useState(data.FullName || "");
  const [gender, setGender] = useState(data.Gender || "");
  const [education, setEducation] = useState(data.Education || "");
  const [profession, setProfession] = useState(data.Profession || "");
  const [designation, setDesignation] = useState(data.Designation || "");
  const [businessAddress, setBusinessAddress] = useState(
    data.BusinessAddress || "",
  );
  const [monthlyIncome, setMonthlyIncome] = useState(data.MonthlyIncome || "");
  const [dob, setDob] = useState(data.DateOfBirth || "");
  const [birthPlace, setBirthPlace] = useState(data.BirthPlace || "");
  const [birthTime, setBirthTime] = useState(data.BirthTime || "");
  const [height, setHeight] = useState(data.Height || "");
  const [complexion, setComplexion] = useState(data.Complexion || "");
  const [weight, setWeight] = useState(data.Weight || "");
  const [manglikStatus, setManglikStatus] = useState(data.ManglikStatus || "");
  const [selfGotra, setSelfGotra] = useState(data.SelfGotra || "");
  const [motherGotra, setMotherGotra] = useState(data.MotherGotra || "");
  const [mobile, setMobile] = useState(data.MobileNumber || "");
  const [email, setEmail] = useState(data.EmailAddress || "");
  const [fatherName, setFatherName] = useState(data.FatherName || "");
  const [motherName, setMotherName] = useState(data.MotherName || "");
  const [address, setAddress] = useState(data.Address || "");
  const [houseNumber, setHouseNumber] = useState(data.HouseNumber || "");
  const [houseType, setHouseType] = useState(data.HouseType || "");
  const [marriedBrothers, setMarriedBrothers] = useState(
    data.MarriedBrothers || "",
  );
  const [unmarriedBrothers, setUnmarriedBrothers] = useState(
    data.UnmarriedBrothers || "",
  );
  const [marriedSisters, setMarriedSisters] = useState(
    data.MarriedSisters || "",
  );
  const [unmarriedSisters, setUnmarriedSisters] = useState(
    data.UnmarriedSisters || "",
  );
  const [maritalStatus, setMaritalStatus] = useState(data.MaritalStatus || "");
  const [photo, setPhoto] = useState(data.Photo || "");
  const [relName, setRelName] = useState(data.RelName || "");
  const [relation, setRelation] = useState(data.Relation || "");
  const [relProfession, setRelProfession] = useState(data.RelProfession || "");
  const [relContact, setRelContact] = useState(data.RelConcact || "");
  const [dalalArea, setDalalArea] = useState(data.DalalArea || "");
  const [dharam, setDharam] = useState(data.Dharam || "");
  const [jati, setJati] = useState(data.Jati || "");
  const [upjati, setUpjati] = useState(data.Upjati || "");
  const [fatherWork, setFatherWork] = useState(data.FatherWork || "");
  const [fatherIncome, setFatherIncome] = useState(data.FatherIncome || "");
  const [motherWork, setMotherWork] = useState(data.MotherWork || "");
  const [motherIncome, setMotherIncome] = useState(data.MotherIncome || "");
  const [stateName, setStateName] = useState(data.State || "");
  const [district, setDistrict] = useState(data.District || "");
  const [tehsil, setTehsil] = useState(data.Tehsil || "");
  const [pincode, setPincode] = useState(data.Pincode || "");
  const [wardNumber, setWardNumber] = useState(data.WardNumber || "");
  const [landmark, setLandmark] = useState(data.LandMark || "");
  const [dalalId, setDalalId] = useState(data.DalalId || "");
  const [phone, setPhone] = useState(data.Phone || "");

  const [updateMarriage, { isLoading }] = useUpdateMarriageMutation();

  const handleUpdate = async () => {
    try {
      const payload = {
        id: data.Id,
        Phone: phone,
        FullName: fullName,
        Gender: gender,
        Education: education,
        Profession: profession,
        Designation: designation,
        BusinessAddress: businessAddress,
        MonthlyIncome: monthlyIncome,
        DateOfBirth: dob,
        BirthPlace: birthPlace,
        BirthTime: birthTime,
        Height: height,
        Complexion: complexion,
        Weight: weight,
        ManglikStatus: manglikStatus,
        SelfGotra: selfGotra,
        MotherGotra: motherGotra,
        MobileNumber: mobile,
        EmailAddress: email,
        FatherName: fatherName,
        MotherName: motherName,
        Address: address,
        HouseNumber: houseNumber,
        HouseType: houseType,
        MarriedBrothers: marriedBrothers,
        UnmarriedBrothers: unmarriedBrothers,
        MarriedSisters: marriedSisters,
        UnmarriedSisters: unmarriedSisters,
        MaritalStatus: maritalStatus,
        Photo: photo,
        RelName: relName,
        Relation: relation,
        RelProfession: relProfession,
        RelConcact: relContact,
        DalalArea: dalalArea,
        Dharam: dharam,
        Jati: jati,
        Upjati: upjati,
        FatherWork: fatherWork,
        FatherIncome: fatherIncome,
        MotherWork: motherWork,
        MotherIncome: motherIncome,
        State: stateName,
        District: district,
        Tehsil: tehsil,
        Pincode: pincode,
        WardNumber: wardNumber,
        LandMark: landmark,
        DalalId: dalalId,
      };

      const response = await updateMarriage(payload).unwrap();
      // console.log("UPDATE RESPONSE =>", response);
      alert("Marriage record updated successfully!");
    } catch (error) {
      console.log("UPDATE ERROR =>", error);
      alert("Failed to update marriage record");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F8F5FF" }}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons
          name="chevron-back"
          size={26}
          color="#040404"
          onPress={() => router.back()}
        />
        <Text style={styles.headerTitle}>Marriage Details</Text>
        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ padding: 15 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Form Fields */}
          {/* Marriage Info */}
          <View style={styles.card}>
            <Text style={styles.title}>Marriage Info</Text>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Full Name</Text>
              <TextInput
                style={styles.editInput}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Full Name"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Gender</Text>
              <TextInput
                style={styles.editInput}
                value={gender}
                onChangeText={setGender}
                placeholder="Gender"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Marital Status</Text>
              <TextInput
                style={styles.editInput}
                value={maritalStatus}
                onChangeText={setMaritalStatus}
                placeholder="Marital Status"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Education</Text>
              <TextInput
                style={styles.editInput}
                value={education}
                onChangeText={setEducation}
                placeholder="Education"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Profession</Text>
              <TextInput
                style={styles.editInput}
                value={profession}
                onChangeText={setProfession}
                placeholder="Profession"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Designation</Text>
              <TextInput
                style={styles.editInput}
                value={designation}
                onChangeText={setDesignation}
                placeholder="Designation"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Business Address</Text>
              <TextInput
                style={styles.editInput}
                value={businessAddress}
                onChangeText={setBusinessAddress}
                placeholder="Business Address"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Monthly Income</Text>
              <TextInput
                style={styles.editInput}
                value={monthlyIncome}
                onChangeText={setMonthlyIncome}
                placeholder="Monthly Income"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Date of Birth</Text>
              <TextInput
                style={styles.editInput}
                value={dob}
                onChangeText={setDob}
                placeholder="Date of Birth"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Birth Place</Text>
              <TextInput
                style={styles.editInput}
                value={birthPlace}
                onChangeText={setBirthPlace}
                placeholder="Birth Place"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Birth Time</Text>
              <TextInput
                style={styles.editInput}
                value={birthTime}
                onChangeText={setBirthTime}
                placeholder="Birth Time"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Height</Text>
              <TextInput
                style={styles.editInput}
                value={height}
                onChangeText={setHeight}
                placeholder="Height"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Complexion</Text>
              <TextInput
                style={styles.editInput}
                value={complexion}
                onChangeText={setComplexion}
                placeholder="Complexion"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Weight</Text>
              <TextInput
                style={styles.editInput}
                value={weight}
                onChangeText={setWeight}
                placeholder="Weight"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Manglik Status</Text>
              <TextInput
                style={styles.editInput}
                value={manglikStatus}
                onChangeText={setManglikStatus}
                placeholder="Manglik Status"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Self Gotra</Text>
              <TextInput
                style={styles.editInput}
                value={selfGotra}
                onChangeText={setSelfGotra}
                placeholder="Self Gotra"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Mother Gotra</Text>
              <TextInput
                style={styles.editInput}
                value={motherGotra}
                onChangeText={setMotherGotra}
                placeholder="Mother Gotra"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Mobile</Text>
              <TextInput
                style={styles.editInput}
                value={mobile}
                onChangeText={setMobile}
                placeholder="Mobile Number"
                keyboardType="number-pad"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Email</Text>
              <TextInput
                style={styles.editInput}
                value={email}
                onChangeText={setEmail}
                placeholder="Email Address"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Father Name</Text>
              <TextInput
                style={styles.editInput}
                value={fatherName}
                onChangeText={setFatherName}
                placeholder="Father Name"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Mother Name</Text>
              <TextInput
                style={styles.editInput}
                value={motherName}
                onChangeText={setMotherName}
                placeholder="Mother Name"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Address</Text>
              <TextInput
                style={styles.editInput}
                value={address}
                onChangeText={setAddress}
                placeholder="Address"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>House Number</Text>
              <TextInput
                style={styles.editInput}
                value={houseNumber}
                onChangeText={setHouseNumber}
                placeholder="House Number"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Ward Number</Text>
              <TextInput
                style={styles.editInput}
                value={wardNumber}
                onChangeText={setWardNumber}
                placeholder="Ward Number"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Dalal Area</Text>
              <TextInput
                style={styles.editInput}
                value={dalalArea}
                onChangeText={setDalalArea}
                placeholder="Dalal Area"
              />
            </View>
          </View>

          {/* Update Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Updating..." : "Update Marriage"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 15,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  editRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  editLabel: {
    width: "35%",
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
  },

  editInput: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  headerTitle: {
    color: "#030303",
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
  },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 8, color: "#7C3AED" },
  input: {
    backgroundColor: "#F9F9F9",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#7C3AED",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
