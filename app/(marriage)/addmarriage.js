import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import CheckBox from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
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
import ShowAllDealerModal from "../../components/ShowAllDealerModal";

import { useInsertMarriageMutation } from "../../redux/marriage/marriageApi";
import { Ionicons } from "@expo/vector-icons";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";
import { getCurrentLocationData } from "../../utils/locationHelper";

export default function AddMarriage() {
  const [fullName, setFullName] = useState("");
  const [Gender, setGender] = useState("");
  const [education, setEducation] = useState("");
  const [profession, setProfession] = useState("");
  const [designation, setDesignation] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [monthlyIncome, setMonthlyIncome] = useState("");

  const [dob, setDob] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [birthTime, setBirthTime] = useState("");

  const [height, setHeight] = useState("");
  const [complexion, setComplexion] = useState("");
  const [weight, setWeight] = useState("");

  const [manglikStatus, setManglikStatus] = useState("");
  const [selfGotra, setSelfGotra] = useState("");
  const [motherGotra, setMotherGotra] = useState("");

  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [fatherName, setFatherName] = useState("");
  const [motherName, setMotherName] = useState("");
  /*  const [address, setAddress] = useState(""); */

  const [houseNo, setHouseNo] = useState("");
  const [houseType, setHouseType] = useState("");

  const [marriedBrothers, setMarriedBrothers] = useState("");
  const [unmarriedBrothers, setUnmarriedBrothers] = useState("");

  const [marriedSisters, setMarriedSisters] = useState("");
  const [unmarriedSisters, setUnmarriedSisters] = useState("");

  const [maritalStatus, setMaritalStatus] = useState("");

  const [Dalal, setDalal] = useState("");

  const [familyMemberName, setFamilyMemberName] = useState("");

  const [familyRelation, setFamilyRelation] = useState("");

  const [familyProfession, setFamilyProfession] = useState("");

  const [familyContact, setFamilyContact] = useState("");

  //new addition
  const [Dharam, setDharam] = useState("");
  const [Jati, setJati] = useState("");
  const [Upjati, setUpjati] = useState("");
  const [FatherWork, setFatherWork] = useState("");
  const [FatherIncome, setFatherIncome] = useState("");
  const [MotherWork, setMotherWork] = useState("");
  const [MotherIncome, setMotherIncome] = useState("");
  // LGD Hierarchy State
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  const [MarrageState, setMarrageState] = useState("");
  const [District, setDistrict] = useState("");
  const [Tehsil, setTehsil] = useState("");

  // Load states from LGD API on mount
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
    setMarrageState(foundState ? foundState.name : "");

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
  const [Pincode, setPincode] = useState("");
  const [WardNumber, setWardNumber] = useState("");
  const [LandMark, setLandMark] = useState("");
  const [DalalId, setDalalId] = useState("");

  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");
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
  const [selectedDealerId, setSelectedDealerId] = useState(null);

  const [legalDocument, setLegalDocument] = useState(false);
  const [dealerModalVisible, setDealerModalVisible] = useState(false);

  const [familyMembers, setFamilyMembers] = useState([
    {
      name: "",
      relation: "",
      profession: "",
      contact: "",
    },
  ]);

  const [photo, setPhoto] = useState(null);

  {
    /* 🔹 Prepare single address string before sending to API */
  }
  const address = `${address1}${address2 ? ", " + address2 : ""}${address3 ? ", " + address3 : ""}${googleLocation ? ", " + googleLocation : ""}`;

  const [insertMarriage, { isLoading }] = useInsertMarriageMutation();

  const pickPhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.7,
        base64: true, // ✅ Convert to Base64 immediately
      });

      if (!result.canceled) {
        // Store the first selected image
        setPhoto(result.assets[0]);
        console.log("Selected image:", result.assets[0].uri);
      }
    } catch (err) {
      console.log("ImagePicker Error:", err);
    }
  };
  ///Validation
  const validateMarriageForm = () => {
    const missingFields = [];

    const required = (fieldName, value) => {
      if (!String(value ?? "").trim()) {
        missingFields.push(fieldName);
      }
    };

    // Religion and caste
    required("Dharam", Dharam);
    required("Jati", Jati);
    required("Up Jati", Upjati);

    // Personal information
    required("Full Name", fullName);
    required("Marital Status", maritalStatus);
    required("Gender", Gender);
    required("Manglik Status", manglikStatus);
    /* required("Self Gotra", selfGotra);
    required("Mother Gotra", motherGotra); */
    required("Education", education);
    required("Profession", profession);
    required("Designation", designation);
    /* required("Business Address", businessAddress); */
    required("Monthly Income", monthlyIncome);

    // Birth details
    /*  required("Date Of Birth", dob);
    required("Birth Place", birthPlace);
    required("Birth Time", birthTime); */

    // Other details
    /*  required("Height", height);
    required("Complexion", complexion);
    required("Weight", weight); */

    // Contact details
    if (!/^\d{10}$/.test(mobile.trim())) {
      missingFields.push("Valid 10 Digit Mobile Number");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      missingFields.push("Valid Email Address");
    }

    // Parents details
    required("Father Name", fatherName);
    /*   required("Father Occupation", FatherWork);
    required("Father Income", FatherIncome); */

    required("Mother Name", motherName);
    /*  required("Mother Occupation", MotherWork);
    required("Mother Income", MotherIncome); */

    // Residence details
    required("State", MarrageState);
    required("District", District);
    required("Tehsil", Tehsil);

    if (!/^\d{6}$/.test(Pincode.trim())) {
      missingFields.push("Valid 6 Digit Pin Code");
    }

    required("House Number", houseNo);
    required("Ward Number", WardNumber);
    /*  required("Landmark", LandMark);
    required("Address 1", address1);
    required("Address 2", address2);
    required("Address 3", address3);
    required("Google Location", googleLocation);
    required("House Type", houseType); */

    // Siblings details
    /* required("Married Brothers Count", marriedBrothers);
    required("Unmarried Brothers Count", unmarriedBrothers);
    required("Married Sisters Count", marriedSisters);
    required("Unmarried Sisters Count", unmarriedSisters); */

    // Other family member details
    familyMembers.forEach((member, index) => {
      const memberNumber = index + 1;

      /*       required(`Family Member ${memberNumber} Name`, member.name);
      required(`Family Member ${memberNumber} Relation`, member.relation);
      required(`Family Member ${memberNumber} Profession`, member.profession); */

      if (!/^\d{10}$/.test(String(member.contact || "").trim())) {
        missingFields.push(
          `Valid 10 Digit Contact Number for Family Member ${memberNumber}`,
        );
      }
    });

    // Photo
    if (!photo?.base64) {
      missingFields.push("Profile Photo");
    }

    // Public / Group Show
    required("Public / Group Show Option", Dalal);

    // Dealer selection only for Group Sub Caste
    /* if (Dalal === "Group Sub Caste" && !selectedDealerId) {
      missingFields.push("Dealer Selection");
    } */

    // Terms checkbox
    if (!legalDocument) {
      missingFields.push("Terms & Conditions Agreement");
    }

    if (missingFields.length > 0) {
      Alert.alert(
        "Required Fields Missing",
        `Please fill/select:\n\n${missingFields
          .map((item, index) => `${index + 1}. ${item}`)
          .join("\n")}`,
      );

      return false;
    }

    return true;
  };

  //Validation complete

  //const submitMarriage = async () => {
  const submitMarriage = async () => {
    if (!validateMarriageForm()) {
      return;
    }
    try {
      // Extract Base64
      const photoBase64 = photo?.base64 || "";

      const phone = await AsyncStorage.getItem("userPhone");

      // Collect all form data
      const data = {
        FullName: fullName,
        Education: education,
        Gender: Gender,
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
        HouseNumber: houseNo,
        HouseType: houseType,
        MarriedBrothers: marriedBrothers,
        UnmarriedBrothers: unmarriedBrothers,
        MarriedSisters: marriedSisters,
        UnmarriedSisters: unmarriedSisters,
        MaritalStatus: maritalStatus,
        Photo: photoBase64, // 🔹 send Base64
        RelName: familyMembers[0]?.name || "",
        Relation: familyMembers[0]?.relation || "",
        RelProfession: familyMembers[0]?.profession || "",
        RelConcact: familyMembers[0]?.contact || "",
        DalalArea: Dalal,

        // 🔹 New fields added
        Dharam: Dharam,
        Jati: Jati,
        Upjati: Upjati,
        FatherWork: FatherWork,
        FatherIncome: FatherIncome,
        MotherWork: MotherWork,
        MotherIncome: MotherIncome,
        State: MarrageState,
        District: District,
        Tehsil: Tehsil,
        Pincode: Pincode,
        WardNumber: WardNumber,
        LandMark: LandMark,
        DalalId: selectedDealerId,
        Phone: phone,
      };

      const response = await insertMarriage(data).unwrap();

      console.log("INSERT RESPONSE =>", response);

      if (response?.Message === "Inserted Successfully") {
        alert("Marriage profile added successfully!");
      } else {
        alert(response?.Message || "Failed to add marriage profile");
      }
    } catch (error) {
      console.log("INSERT ERROR =>", error);
      alert("An error occurred while submitting the form");
    }
  };

  const addFamilyMember = () => {
    setFamilyMembers([
      ...familyMembers,
      {
        name: "",
        relation: "",
        profession: "",
        contact: "",
      },
    ]);
  };

  const removeFamilyMember = (index) => {
    if (familyMembers.length === 1) return;

    const updated = [...familyMembers];

    updated.splice(index, 1);

    setFamilyMembers(updated);
  };

  const updateFamilyMember = (index, field, value) => {
    const updated = [...familyMembers];

    updated[index][field] = value;

    setFamilyMembers(updated);
  };

  <ShowAllDealerModal
    visible={dealerModalVisible}
    onClose={() => setDealerModalVisible(false)}
    onSelectDealer={(id) => {
      setSelectedDealerId(id); // Dealer ID parent state me store karo
      setDealerModalVisible(false); // Modal close
    }}
  />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Marriage Registration</Text>

        <Text style={styles.headerSubtitle}>विवाह पंजीकरण फॉर्म</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              padding: 15,
            }}
          >
            {/* Religion and Cast */}

            <Text style={styles.sectionTitle}>Religion and Cast</Text>

            <Text style={styles.label}>
              धर्म / Dharam <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              value={Dharam}
              onChangeText={setDharam}
              placeholder="Enter Dharam"
              style={styles.input}
            />

            <Text style={styles.label}>
              जाति / Jati <Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              value={Jati}
              onChangeText={setJati}
              placeholder="Enter Jati"
              style={styles.input}
            />

            <Text style={styles.label}>
              उप-जाति / Up Jati<Text style={styles.required}> *</Text>
            </Text>
            <TextInput
              value={Upjati}
              onChangeText={setUpjati}
              placeholder="Enter Up Jati"
              style={styles.input}
            />

            {/* Personal Information */}

            <Text style={styles.sectionTitle}>Personal Information</Text>

            <Text style={styles.label}>
              नाम / Full Name <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter Full Name"
            />

            <Text style={styles.label}>
              वैवाहिक स्थिति / Marital Status{" "}
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={maritalStatus}
                onValueChange={(value) => setMaritalStatus(value)}
              >
                <Picker.Item label="Select Status" value="" />

                <Picker.Item label="Unmarried" value="Unmarried" />

                <Picker.Item label="Divorced" value="Divorced" />

                <Picker.Item label="Widow" value="Widow" />

                <Picker.Item label="Widower" value="Widower" />
              </Picker>
            </View>

            <Text style={styles.label}>
              लिंग / Gender <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={Gender}
                onValueChange={(value) => setGender(value)}
              >
                <Picker.Item label="Select Gender" value="" />

                <Picker.Item label="Male" value="Male" />

                <Picker.Item label="Female" value="Female" />
              </Picker>
            </View>

            {/*     <TextInput
              style={styles.input}
              value={Gender}
              onChangeText={setGender}
              placeholder="Enter Gender"
            /> */}

            <Text style={styles.label}>
              मांगलिक स्थिति / Manglik Status{" "}
              <Text style={styles.required}> *</Text>
            </Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={manglikStatus}
                onValueChange={(value) => setManglikStatus(value)}
              >
                <Picker.Item label="Select Manglik Status" value="" />

                <Picker.Item label="Manglik" value="Manglik" />

                <Picker.Item label="Non Manglik" value="Non Manglik" />

                <Picker.Item label="Don't Know" value="Don't Know" />
              </Picker>
            </View>

            <Text style={styles.label}>गोत्र स्वयं / Self Gotra </Text>

            <TextInput
              style={styles.input}
              value={selfGotra}
              onChangeText={setSelfGotra}
              placeholder="Enter Self Gotra"
            />

            <Text style={styles.label}>गोत्र माता / Mother Gotra</Text>

            <TextInput
              style={styles.input}
              value={motherGotra}
              onChangeText={setMotherGotra}
              placeholder="Enter Mother Gotra"
            />

            <Text style={styles.label}>
              शिक्षा / Education <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={education}
              onChangeText={setEducation}
              placeholder="Enter Education"
            />

            <Text style={styles.label}>
              व्यवसाय / Profession <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={profession}
              onChangeText={setProfession}
              placeholder="Enter Profession"
            />

            <Text style={styles.label}>
              पद / Designation <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={designation}
              onChangeText={setDesignation}
              placeholder="Enter Designation"
            />

            <Text style={styles.label}>व्यवसाय का पता / Business Address</Text>

            <TextInput
              style={styles.input}
              value={businessAddress}
              onChangeText={setBusinessAddress}
              placeholder="Enter Business Address"
            />

            <Text style={styles.label}>
              मासिक आय / Monthly Income <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={monthlyIncome}
              keyboardType="numeric"
              onChangeText={setMonthlyIncome}
              placeholder="Enter Monthly Income"
            />

            {/* Birth Details */}

            <Text style={styles.sectionTitle}>
              Birth Details <Text style={styles.required}> *</Text>
            </Text>

            <Text style={styles.label}>जन्म दिनांक / Date Of Birth</Text>

            <TextInput
              style={styles.input}
              value={dob}
              onChangeText={setDob}
              placeholder="DD/MM/YYYY"
            />

            <Text style={styles.label}>
              जन्म स्थान / Birth Place <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={birthPlace}
              onChangeText={setBirthPlace}
              placeholder="Enter Birth Place"
            />

            <Text style={styles.label}>
              जन्म समय / Birth Time <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={birthTime}
              onChangeText={setBirthTime}
              placeholder="10:30 AM"
            />

            <Text style={styles.sectionTitle}>Other Details </Text>

            <Text style={styles.label}>
              ऊँचाई / Height <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={height}
              onChangeText={setHeight}
              placeholder="Example 5'10"
            />

            <Text style={styles.label}>
              रंग / Complexion <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={complexion}
              onChangeText={setComplexion}
              placeholder="Fair / Wheatish / Dark"
            />

            <Text style={styles.label}>
              वजन / Weight <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={weight}
              keyboardType="numeric"
              onChangeText={setWeight}
              placeholder="Enter Weight"
            />
            {/* Marriage Details 

            <Text style={styles.sectionTitle}>Marriage Details</Text>*/}

            {/* Contact Information */}

            <Text style={styles.sectionTitle}>Contact Information</Text>

            <Text style={styles.label}>
              मोबाइल नंबर / Mobile Number{" "}
              <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={mobile}
              keyboardType="phone-pad"
              onChangeText={setMobile}
              placeholder="Enter Mobile Number"
            />

            <Text style={styles.label}>
              ईमेल / Email Address <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={email}
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="Enter Email Address"
            />

            {/* Family Information */}

            <Text style={styles.sectionTitle}>Family Information</Text>

            <Text style={styles.label}>
              पिता का नाम / Father Name <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={fatherName}
              onChangeText={setFatherName}
              placeholder="Enter Father Name"
            />

            <Text style={styles.label}>
              पिता का व्यवसाय / Father Occupation
              <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              value={FatherWork}
              onChangeText={setFatherWork}
              placeholder="Enter Father Name"
            />

            <Text style={styles.label}>पिता का आय / Father Income</Text>

            <TextInput
              style={styles.input}
              value={FatherIncome}
              onChangeText={setFatherIncome}
              placeholder="Enter Father Name"
            />

            <Text style={styles.label}>माता का नाम / Mother Name</Text>

            <TextInput
              style={styles.input}
              value={motherName}
              onChangeText={setMotherName}
              placeholder="Enter Mother Name"
            />

            <Text style={styles.label}>
              माता का व्यवसाय / Mother Occupation
            </Text>
            <TextInput
              style={styles.input}
              value={MotherWork}
              onChangeText={setMotherWork}
              placeholder="Enter Mother Name"
            />

            <Text style={styles.label}>माता का आय / Mother Income</Text>

            <TextInput
              style={styles.input}
              value={MotherIncome}
              onChangeText={setMotherIncome}
              placeholder="Enter Mother Name"
            />

            {/* House Details */}

            <Text style={styles.sectionTitle}>Residence Information</Text>

            {/* State */}

            <Text style={styles.label}>
              State <Text style={styles.required}> *</Text>
            </Text>

            <View style={[styles.pickerBox, { marginBottom: 15 }]}>
              {loadingStates ? (
                <View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                  <ActivityIndicator size="small" color="#7C3AED" />
                  <Text style={{ marginLeft: 10, color: "#666" }}>Loading States / लोड हो रहा है...</Text>
                </View>
              ) : (
                <Picker
                  selectedValue={selectedStateCode}
                  onValueChange={(value) => handleStateChange(value)}
                >
                  <Picker.Item label="Select State / राज्य चुनें" value="" />
                  {statesList.map((state) => (
                    <Picker.Item key={state.code} label={state.name} value={state.code} />
                  ))}
                </Picker>
              )}
            </View>

            {/* City / District */}

            <Text style={styles.label}>
              District <Text style={styles.required}> *</Text>
            </Text>

            <View style={[styles.pickerBox, { marginBottom: 15 }]}>
              {loadingDistricts ? (
                <View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                  <ActivityIndicator size="small" color="#7C3AED" />
                  <Text style={{ marginLeft: 10, color: "#666" }}>Loading Districts / लोड हो रहा है...</Text>
                </View>
              ) : (
                <Picker
                  selectedValue={selectedDistrictCode}
                  enabled={!!selectedStateCode && !loadingDistricts}
                  onValueChange={(value) => handleDistrictChange(value)}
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

            {/* Tehsil */}

            <Text style={styles.label}>
              Tehsil <Text style={styles.required}> *</Text>
            </Text>

            {selectedDistrictCode && !loadingTehsils && tehsilsList.length === 0 ? (
              <TextInput
                style={styles.input}
                placeholder="Enter Tehsil / तहसील दर्ज करें"
                value={Tehsil}
                onChangeText={setTehsil}
              />
            ) : (
              <View style={[styles.pickerBox, { marginBottom: 15 }]}>
                {loadingTehsils ? (
                  <View style={{ padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                    <ActivityIndicator size="small" color="#7C3AED" />
                    <Text style={{ marginLeft: 10, color: "#666" }}>Loading Tehsils / लोड हो रहा है...</Text>
                  </View>
                ) : (
                  <Picker
                    selectedValue={Tehsil}
                    enabled={!!selectedDistrictCode && !loadingTehsils}
                    onValueChange={(value) => handleTehsilChange(value)}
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

            {/* Pin */}

            <Text style={styles.label}>
              Pin Code <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              placeholder="Enter Pin Code"
              value={Pincode}
              onChangeText={setPincode}
            />

            {/* HOuse Number */}

            <Text style={styles.label}>
              House Number <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              placeholder="Enter House NUmber"
              value={houseNo}
              onChangeText={setHouseNo}
            />

            {/* Ward  Number */}

            <Text style={styles.label}>
              Ward Number <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              placeholder="Enter Ward NUmber"
              value={WardNumber}
              onChangeText={setWardNumber}
            />

            {/* Landmark */}

            <Text style={styles.label}>
              Landmark <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Landmark"
              value={LandMark}
              onChangeText={setLandMark}
            />

            {/* Additionali Address */}

            <Text style={styles.label}>
              Address 1 <Text style={styles.required}> *</Text>
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Address 1"
              value={address1}
              onChangeText={setAddress1}
            />

            <Text style={styles.label}>Address 2</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Address 2"
              value={address2}
              onChangeText={setAddress2}
            />

            <Text style={styles.label}>Address 3</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter Address 3"
              value={address3}
              onChangeText={setAddress3}
            />

            <View style={styles.locationHeaderRow}>
              <Text style={styles.label}>Google Location</Text>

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
              placeholder="Get Current Location (or paste map link)"
              value={googleLocation}
              onChangeText={setGoogleLocation}
            />

            <Text style={styles.label}>मकान प्रकार / House Type</Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={houseType}
                onValueChange={(value) => setHouseType(value)}
              >
                <Picker.Item label="Select House Type" value="" />

                <Picker.Item label="Own House" value="Own House" />

                <Picker.Item label="Rented House" value="Rented House" />
              </Picker>
            </View>
            {/* Siblings Information */}

            <Text style={styles.sectionTitle}>Siblings Information</Text>

            <Text style={styles.label}>विवाहित भाई / Married Brothers</Text>

            <TextInput
              style={styles.input}
              value={marriedBrothers}
              onChangeText={setMarriedBrothers}
              keyboardType="number-pad"
              placeholder="Enter Count"
            />

            <Text style={styles.label}>अविवाहित भाई / Unmarried Brothers</Text>

            <TextInput
              style={styles.input}
              value={unmarriedBrothers}
              onChangeText={setUnmarriedBrothers}
              keyboardType="number-pad"
              placeholder="Enter Count"
            />

            <Text style={styles.label}>विवाहित बहन / Married Sisters</Text>

            <TextInput
              style={styles.input}
              value={marriedSisters}
              onChangeText={setMarriedSisters}
              keyboardType="number-pad"
              placeholder="Enter Count"
            />

            <Text style={styles.label}>अविवाहित बहन / Unmarried Sisters</Text>

            <TextInput
              style={styles.input}
              value={unmarriedSisters}
              onChangeText={setUnmarriedSisters}
              keyboardType="number-pad"
              placeholder="Enter Count"
            />

            {/* Marital Status 

            <Text style={styles.sectionTitle}>Marital Status</Text>*/}

            {/* Other Family Members */}

            <Text style={styles.sectionTitle}>Other Family Members</Text>

            {familyMembers.map((member, index) => (
              <View key={index} style={styles.memberCard}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text style={styles.memberTitle}>Member {index + 1}</Text>

                  {familyMembers.length > 1 && (
                    <TouchableOpacity onPress={() => removeFamilyMember(index)}>
                      <Text
                        style={{
                          color: "red",
                          fontWeight: "700",
                        }}
                      >
                        Remove
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>

                <Text style={styles.label}>Name</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter Name"
                  value={member.name}
                  onChangeText={(text) =>
                    updateFamilyMember(index, "name", text)
                  }
                />

                <Text style={styles.label}>Relation</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Brother / Sister"
                  value={member.relation}
                  onChangeText={(text) =>
                    updateFamilyMember(index, "relation", text)
                  }
                />

                <Text style={styles.label}>Profession</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Profession"
                  value={member.profession}
                  onChangeText={(text) =>
                    updateFamilyMember(index, "profession", text)
                  }
                />

                <Text style={styles.label}>Contact Number</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Contact Number"
                  keyboardType="phone-pad"
                  maxLength={10}
                  value={member.contact}
                  onChangeText={(text) =>
                    updateFamilyMember(index, "contact", text)
                  }
                />
              </View>
            ))}

            {/* Upload Photo */}

            <Text style={styles.sectionTitle}>
              Upload Photo <Text style={styles.required}> *</Text>
            </Text>

            <TouchableOpacity style={styles.uploadButton} onPress={pickPhoto}>
              <Text style={styles.uploadText}>Select Photo</Text>
            </TouchableOpacity>

            {photo && (
              <Image source={{ uri: photo.uri }} style={styles.previewImage} />
            )}

            {/* Marital Status */}

            <Text style={styles.sectionTitle}>Public/Group Show</Text>

            <Text style={styles.label}>वैवाहिक स्थिति / Public/Group Show</Text>

            <View style={styles.pickerBox}>
              <Picker
                selectedValue={Dalal}
                onValueChange={(value) => {
                  setDalal(value);
                  if (value.trim() === "Group Sub Caste") {
                    setDealerModalVisible(true);
                  }
                }}
              >
                <Picker.Item label="Select Status" value="" />
                <Picker.Item label="Public" value="Public" />
                <Picker.Item label="Group Sub Caste" value="Group Sub Caste" />
                <Picker.Item label="Sub Caste" value="Sub Caste" />
                <Picker.Item label="Caste" value="Caste" />
              </Picker>

              {dealerModalVisible && (
                <ShowAllDealerModal
                  visible={dealerModalVisible}
                  onClose={() => setDealerModalVisible(false)}
                  onSelectDealer={(id) => {
                    setSelectedDealerId(id);
                    setDealerModalVisible(false);
                  }}
                />
              )}
            </View>

            {/* Legal Document / Terms Agreement */}
            <Text style={styles.label}>
              I Agree{" "}
              <Text
                style={{ color: "#2563EB", textDecorationLine: "underline" }}
                onPress={() => router.push("/privacypolicy")}
              >
                (Read Document)
              </Text>
            </Text>

            <View style={styles.checkboxContainer}>
              <CheckBox
                value={legalDocument} // checkbox checked state
                onValueChange={setLegalDocument} // update state
                tintColors={{ true: "#7C3AED", false: "#ddd" }}
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                { backgroundColor: legalDocument ? "#7C3AED" : "#A78BFA" }, // disable color
              ]}
              onPress={submitMarriage}
              disabled={!legalDocument || isLoading} // disable until checked or loading
            >
              <Text style={styles.submitText}>
                {isLoading ? "Submitting..." : "Add Marriage Details"}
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

  header: {
    backgroundColor: "#6D28D9",
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
  },

  headerSubtitle: {
    color: "rgba(255,255,255,0.85)",
    marginTop: 5,
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6D28D9",
    marginTop: 20,
    marginBottom: 10,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 15,
  },

  textArea: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 15,
    minHeight: 120,
    textAlignVertical: "top",
  },

  pickerBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    overflow: "hidden",
  },

  uploadButton: {
    backgroundColor: "#6D28D9",
    height: 55,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  uploadText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },

  previewImage: {
    width: "100%",
    height: 250,
    borderRadius: 15,
    marginTop: 15,
  },

  submitButton: {
    backgroundColor: "#6D28D9",
    height: 58,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  memberCard: {
    backgroundColor: "#F3E8FF",

    padding: 15,

    borderRadius: 16,

    marginBottom: 15,

    borderWidth: 1,

    borderColor: "#DDD6FE",
  },

  memberTitle: {
    fontSize: 16,

    fontWeight: "700",

    color: "#6D28D9",

    marginBottom: 10,
  },

  addMemberButton: {
    backgroundColor: "#7C3AED",

    height: 50,

    borderRadius: 14,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 10,
  },

  addMemberText: {
    color: "#fff",

    fontWeight: "700",

    fontSize: 15,
  },
  required: {
    color: "red",
    fontSize: 12,
    fontWeight: "bold",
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
