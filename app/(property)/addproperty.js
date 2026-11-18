import * as FileSystem from "expo-file-system/legacy";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import CheckBox from "expo-checkbox";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { useInsertPropertyMutation } from "../../redux/property/propertyApi";
import { fetchDistricts, fetchStates, fetchSubdistricts } from "../../utils/lgdApi";
import { getCurrentLocationData } from "../../utils/locationHelper";

///eas build --platform android --profile production

export default function AddProperty() {
  const [eastRoad, setEastRoad] = useState(false);

  const [eastRoadLength, setEastRoadLength] = useState("");

  const [westRoad, setWestRoad] = useState(false);

  const [westRoadLength, setWestRoadLength] = useState("");

  const [northRoad, setNorthRoad] = useState(false);

  const [northRoadLength, setNorthRoadLength] = useState("");

  const [southRoad, setSouthRoad] = useState(false);

  const [southRoadLength, setSouthRoadLength] = useState("");

  const [legalDocument, setLegalDocument] = useState(false);

  const [legalDocument1, setLegalDocument1] = useState(false);

  //const [possessionPeriod, setPossessionPeriod] = useState("");

  const [propertyTYpe, setpropertyTYpe] = useState("");

  // LGD Hierarchy State
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");

  const handleStateChange = async (stateCode) => {
    setSelectedStateCode(stateCode);
    const foundState = statesList.find((s) => String(s.code) === String(stateCode));
    setStateName(foundState ? foundState.name : "");

    // Reset dependent fields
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

    // Reset dependent fields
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

  // Fetch initial states from LGD API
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
  const [tehsil, setTehsil] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pinCode, setPinCode] = useState("");

  const [propertyPosition, setPropertyPosition] = useState("");

  const [nature, setNature] = useState("");

  const [totalArea, setTotalArea] = useState("");

  const [eastSide, setEastSide] = useState("");
  const [westSide, setWestSide] = useState("");
  const [northSide, setNorthSide] = useState("");
  const [southSide, setSouthSide] = useState("");

  const [ownerMobile, setOwnerMobile] = useState("");

  const [totalOwners, setTotalOwners] = useState("");

  const [contactTime, setContactTime] = useState("");

  const [saleValue, setSaleValue] = useState("");

  const [possessionPeriod, setPossessionPeriod] = useState("");

  const [chainPosition, setChainPosition] = useState("");

  const [remarks, setRemarks] = useState("");

  /* const [propertyImage, setPropertyImage] = useState(null);

  const [propertyVideo, setPropertyVideo] = useState(null); */

  const [propertyImages, setPropertyImages] = useState([]);

  const [propertyVideos, setPropertyVideos] = useState([]);

  const [propertyType, setPropertyType] = useState("");

  const [ownerContactType, setOwnerContactType] = useState("");

  const [dealerType, setDealerType] = useState("");

  //New Changes

  const [yard1, setYard1] = useState("");
  const [yard2, setYard2] = useState("");

  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");

  const [wardNo, setWardNo] = useState("");
  const [latLong, setLatLong] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);

  const handleGetCurrentLocation = async () => {
    setLoadingLocation(true);
    const data = await getCurrentLocationData();
    if (data) {
      setLatLong(data.mapsUrl);
    }
    setLoadingLocation(false);
  };

  const [measurement, setMeasurement] = useState("");

  const [dealerAddress, setDealerAddress] = useState("");

  const [dealerFirmName, setDealerFirmName] = useState("");
  const [dealerEstablishedYear, setDealerEstablishedYear] = useState("");

  const [dealerState, setDealerState] = useState("");
  const [dealerDistrict, setDealerDistrict] = useState("");
  const [dealerTehsil, setDealerTehsil] = useState("");
  const [houseno, sethouseno] = useState("");

  ///second changes

  const [dealerModalVisible, setDealerModalVisible] = useState(false);

  const [insertProperty, { isLoading }] = useInsertPropertyMutation();

  const bothHW = `${wardNo}${houseno ? ", " + houseno : ""}`;

  const convertVideoToBase64 = async (uri) => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: "base64",
      });

      return base64;
    } catch (error) {
      console.log("VIDEO BASE64 ERROR =>", error);

      return "";
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      allowsMultipleSelection: true,

      quality: 0.7,

      base64: true,

      selectionLimit: 5,
    });

    if (!result.canceled) {
      setPropertyImages(result.assets);
    }
  };

  const pickVideo = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert("Permission Required", "Gallery permission required");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,

        allowsMultipleSelection: true,

        quality: 0.5,
      });

      console.log("VIDEO RESULT =>", result);

      if (!result.canceled) {
        setPropertyVideos(result.assets);

        console.log("VIDEO OBJECT =>", result.assets[0]);
      }
    } catch (error) {
      console.log("VIDEO PICK ERROR =>", error);
    }
  };

  //Validation function

  const validatePropertyForm = () => {
    const missingFields = [];

    const required = (fieldName, value) => {
      if (!String(value ?? "").trim()) {
        missingFields.push(fieldName);
      }
    };

    // Property basic details
    required("Property Type", propertyTYpe);
    required("Property State", stateName);
    required("Property District", city);
    required("Property Tehsil", tehsil);

    if (!/^\d{6}$/.test(pinCode.trim())) {
      missingFields.push("Valid 6 Digit Pin Code");
    }

    required("House Number", houseno);
    required("Ward Number", wardNo);
    required("Landmark", landmark);
    /*  required("Address 1", address1);
    required("Address 2", address2);
    required("Google Location", latLong); */

    required("Property Position", propertyPosition);
    required("Nature Of Property", nature);
    required("Property Location Position", dealerAddress);
    required("Property Total Area", totalArea);
    required("Area Measurement", yard1);

    // Four side property lengths
    required("Property Length East Side", eastSide);
    required("Property Length West Side", westSide);
    required("Property Length North Side", northSide);
    required("Property Length South Side", southSide);

    // Road length is compulsory only when respective road switch is ON
    /*  if (eastRoad) {
      required("Government Road Length On East Side", eastRoadLength);
    }

    if (westRoad) {
      required("Government Road Length On West Side", westRoadLength);
    }

    if (northRoad) {
      required("Government Road Length On North Side", northRoadLength);
    }

    if (southRoad) {
      required("Government Road Length On South Side", southRoadLength);
    } */

    // Owner details
    required("Property Owner Name", measurement);

    if (!/^\d{10}$/.test(ownerMobile.trim())) {
      missingFields.push("Valid 10 Digit Owner Mobile Number");
    }

    required("Property Total Owners", totalOwners);
    required("Owner Contact Time", contactTime);
    required("Property Sale Value / Rent Demand", saleValue);
    required("Second Area Measurement", yard2);
    required("Possession Period After Agreement", possessionPeriod);
    required("Property Chain Position", chainPosition);
    required("Additional Remarks", remarks);

    // Property legal document checkbox
    /*  if (!legalDocument) {
      missingFields.push("Property Owner Legal Document Checkbox");
    }

    // Image and video
    if (propertyImages.length === 0) {
      missingFields.push("At Least One Property Image");
    }

    if (propertyVideos.length === 0) {
      missingFields.push("At Least One Property Video");
    } */

    // Listing type
    required("Property Listing Type", propertyType);

    // Owner condition
    if (propertyType === "Owner") {
      required("Contact Preference", ownerContactType);
    }

    // Dealer condition
    if (propertyType === "Dealer") {
      required("Dealer Option", dealerType);
      required("Dealer Firm Name", dealerFirmName);
      required("Dealer Established Year", dealerEstablishedYear);
      required("Dealer State", dealerState);
      required("Dealer District", dealerDistrict);
      required("Dealer Tehsil", dealerTehsil);
    }

    // Final agreement checkbox
    /* if (!legalDocument1) {
      missingFields.push("Terms & Conditions Agreement");
    } */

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

  //Validation function end

  //const submitProperty = async () => {
  const submitProperty = async () => {
    if (!validatePropertyForm()) {
      return;
    }
    try {
      console.log("IMAGE 1 LENGTH =>", image1?.length);

      console.log("VIDEO 1 LENGTH =>", video1?.length);

      console.log("VIDEO1 SIZE =>", video1?.length);

      console.log("VIDEO2 SIZE =>", video2?.length);

      console.log("VIDEO BASE64 =>", propertyVideos[0]?.base64);
      const image1 = propertyImages[0]?.base64 || "";

      const image2 = propertyImages[1]?.base64 || "";

      const image3 = propertyImages[2]?.base64 || "";

      const image4 = propertyImages[3]?.base64 || "";

      const image5 = propertyImages[4]?.base64 || "";

      const video1 = propertyVideos[0]
        ? await convertVideoToBase64(propertyVideos[0].uri)
        : "";

      const video2 = propertyVideos[1]
        ? await convertVideoToBase64(propertyVideos[1].uri)
        : "";

      const phone = await AsyncStorage.getItem("userPhone");

      const response = await insertProperty({
        PropertyState: stateName,

        PropertyCity: city,

        PropertyTehsil: tehsil,

        Landmark: landmark,

        PinCode: pinCode,

        PropertyPosition: propertyPosition,

        NatureOfProperty: nature,

        PropertyTotalArea: totalArea,

        //new changes
        Yard1: yard1 || "",
        Yard2: yard2 || "",

        Address1: address1 || "",
        Address2: address2 || "",
        Address3: address3 || "",

        WardNo: bothHW || "",
        LatLong: latLong || "",
        Measurement: measurement || "",

        DealerFirmName: dealerFirmName || "",
        DealerEstablishedYear: dealerEstablishedYear || "",
        DealerAddress: dealerAddress || "",

        State: dealerState || "",
        District: dealerDistrict || "",
        Tehsil: dealerTehsil || "",

        PropertyLengthEastSide: eastSide,

        GovernmentRoadOnEastSide: eastRoadLength,

        PropertyLengthWestSide: westSide,

        GovernmentRoadOnWestSide: westRoadLength,

        PropertyLengthNorthSide: northSide,

        GovernmentRoadOnNorthSide: northRoadLength,

        PropertyLengthSouthSide: southSide,

        GovernmentRoadOnSouthSide: southRoadLength,

        PropertyOwnerMobileNumber: ownerMobile,

        PropertyTotalOwners: totalOwners,

        OwnerContactTime: contactTime,

        PropertySaleValue: saleValue,

        PossessionPeriodAfterAgreement: possessionPeriod,

        PropertyOwnerLegalDocument: legalDocument ? "Yes" : "No",

        PropertyImage: image1,

        PropertyImage1: image2,

        PropertyImage2: image3,

        PropertyImage3: image4,

        PropertyImage4: image5,

        PropertyVideo: video1,

        PropertyVideo1: video2,

        PropertyChainPosition: chainPosition,

        AdditionalRemarks: remarks,

        OwnersDealer: propertyType,

        ChatCall: ownerContactType,

        ShowSelfAll: dealerType,

        TypeSaleRent: propertyTYpe,

        Phone: phone,
      }).unwrap();

      console.log("PROPERTY RESPONSE =>", response);

      alert("Property Added Successfully");
    } catch (error) {
      console.log("PROPERTY ERROR =>", error);

      alert("Property Save Failed");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Property</Text>

        <Text style={styles.headerSubtitle}>Fill Property Details</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* Property Type */}
            <View style={styles.card}>
              <Text style={styles.label}>
                Property Type/संपत्ति का प्रकार
                <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Sale/Rent/Leas"
                value={propertyTYpe}
                onChangeText={setpropertyTYpe}
              />

              {/* State */}
              <Text style={styles.label}>
                Property State/संपत्ति का राज्य
                <Text style={styles.required}> *</Text>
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
                Property District/संपत्ति का जिला
                <Text style={styles.required}> *</Text>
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
                Property Tehsil/संपत्ति की तहसील
                <Text style={styles.required}> *</Text>
              </Text>

              {selectedDistrictCode && !loadingTehsils && tehsilsList.length === 0 ? (
                <TextInput
                  style={styles.input}
                  placeholder="Enter Tehsil / तहसील दर्ज करें"
                  value={tehsil}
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
                      selectedValue={tehsil}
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
                Pin Code/पिन कोड
                <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                placeholder="Enter Pin Code"
                value={pinCode}
                onChangeText={setPinCode}
              />
            </View>
            {/* HOuse Number */}

            <View style={styles.card}>
              <Text style={styles.label}>
                House Number/मकान नंबर
                <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                placeholder="Enter House Number"
                value={houseno}
                onChangeText={sethouseno}
              />

              {/* Ward Number */}

              <Text style={styles.label}>
                Ward Number/वार्ड नंबर
                <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                placeholder="Enter Ward Number"
                value={wardNo}
                onChangeText={setWardNo}
              />

              {/* Landmark */}

              <Text style={styles.label}>
                Landmark/नजदीकी पहचान
                <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Landmark"
                value={landmark}
                onChangeText={setLandmark}
              />

              {/* Additional Address */}

              <Text style={styles.label}>
                Address 1/पता 1<Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Address 1"
                value={address1}
                onChangeText={setAddress1}
              />

              <Text style={styles.label}>Address 2/पता 2</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Address 2"
                value={address2}
                onChangeText={setAddress2}
              />

              <View style={styles.locationHeaderRow}>
                <Text style={styles.label}>
                  Google Location/गूगल लोकेशन
                  <Text style={styles.required}> *</Text>
                </Text>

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
                value={latLong}
                onChangeText={setLatLong}
              />
            </View>

            {/* Property Position */}

            <View style={styles.card}>
              <Text style={styles.label}>
                Property Position/संपत्ति की स्थिति{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={propertyPosition}
                  onValueChange={(value) => setPropertyPosition(value)}
                >
                  <Picker.Item label="Select Position" value="" />

                  <Picker.Item label="Plot" value="Plot" />

                  <Picker.Item label="Flat" value="Flat" />

                  <Picker.Item label="Makan" value="Makan" />

                  <Picker.Item label="Dukan" value="Dukan" />

                  <Picker.Item
                    label="Agricultural Land"
                    value="Agricultural Land"
                  />

                  <Picker.Item
                    label="Industrial Land"
                    value="Industrial Land"
                  />

                  <Picker.Item label="Villa" value="Villa" />

                  <Picker.Item label="Farm House" value="Farm House" />

                  <Picker.Item label="Other" value="Other" />
                </Picker>
              </View>

              {/* Nature Of Property */}

              <Text style={styles.label}>
                Nature Of Property/संपत्ति का स्वरूप{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={nature}
                  onValueChange={(value) => setNature(value)}
                >
                  <Picker.Item label="Select Nature" value="" />

                  <Picker.Item label="Commercial" value="Commercial" />

                  <Picker.Item label="Residential" value="Residential" />

                  <Picker.Item label="Industrial" value="Industrial" />

                  <Picker.Item label="Agricultural" value="Agricultural" />

                  <Picker.Item label="Other" value="Other" />
                </Picker>
              </View>

              {/* Property Locatioon Position */}

              <Text style={styles.label}>
                Property Location Position/संपत्ति के स्थान की स्थिति{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={dealerAddress}
                  onValueChange={(value) => setDealerAddress(value)}
                >
                  <Picker.Item label="Select Nature" value="" />

                  <Picker.Item label="National Highway" value="Commercial" />

                  <Picker.Item label="State Highway" value="Residential" />

                  <Picker.Item
                    label="Local City Main Connecting ROad"
                    value="Industrial"
                  />

                  <Picker.Item
                    label="Local City Main Bajar"
                    value="Agricultural"
                  />

                  <Picker.Item
                    label="Government Appproved Regidencial Area"
                    value="Agricultural"
                  />

                  <Picker.Item
                    label="Government Appproved Commercial area"
                    value="Agricultural"
                  />

                  <Picker.Item label="Other Area" value="Other" />
                </Picker>
              </View>
            </View>
            {/* Total Area */}

            <View style={styles.card}>
              <Text style={styles.label}>
                Property Total Area/संपत्ति का कुल क्षेत्रफल{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Total Area"
                value={totalArea}
                onChangeText={setTotalArea}
              />

              {/* Property Locatioon Position */}

              <Text style={styles.label}>
                Area Measurement/क्षेत्रफल की माप
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={yard1}
                  onValueChange={(value) => setYard1(value)}
                >
                  <Picker.Item label="Sq.Yard" value="Sq.Yard" />

                  <Picker.Item label="Sq.Mtr" value="Sq.Mtr" />

                  <Picker.Item label="Sq Feet" value="Sq Feet" />
                </Picker>
              </View>

              {/* ================= EAST SIDE ================= */}

              <Text style={styles.label}>Property Length East Side</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter East Side Length"
                value={eastSide}
                onChangeText={setEastSide}
              />

              <Text style={styles.label}>Government Road On East Side</Text>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>Government Road Available</Text>

                <Switch
                  value={eastRoad}
                  onValueChange={(val) => {
                    setEastRoad(val);

                    // SAFE RESET (important)
                    if (!val) setEastRoadLength("");
                  }}
                  trackColor={{ false: "#D1D5DB", true: "#A78BFA" }}
                  thumbColor={eastRoad ? "#7C3AED" : "#F4F4F5"}
                />
              </View>

              <TextInput
                value={eastRoadLength}
                onChangeText={setEastRoadLength}
                placeholder="Enter Road Length (Feet)"
                keyboardType="numeric"
                style={[
                  styles.input,
                  !eastRoad && {
                    backgroundColor: "#F3F4F6",
                    opacity: 0.6,
                  },
                ]}
                editable={eastRoad} // ⭐ IMPORTANT FIX
              />

              {/* ================= WEST SIDE ================= */}

              <Text style={styles.label}>Property Length West Side</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter West Side Length"
                value={westSide}
                onChangeText={setWestSide}
              />

              <Text style={styles.label}>Government Road On West Side</Text>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>Government Road Available</Text>

                <Switch
                  value={westRoad}
                  onValueChange={(val) => {
                    setWestRoad(val);
                    if (!val) setWestRoadLength("");
                  }}
                />
              </View>

              <TextInput
                value={westRoadLength}
                onChangeText={setWestRoadLength}
                placeholder="Enter Road Length (Feet)"
                keyboardType="numeric"
                style={[
                  styles.input,
                  !westRoad && { backgroundColor: "#F3F4F6", opacity: 0.6 },
                ]}
                editable={westRoad}
              />

              {/* ================= NORTH SIDE ================= */}

              <Text style={styles.label}>Property Length North Side</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter North Side Length"
                value={northSide}
                onChangeText={setNorthSide}
              />

              <Text style={styles.label}>Government Road On North Side</Text>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>Government Road Available</Text>

                <Switch
                  value={northRoad}
                  onValueChange={(val) => {
                    setNorthRoad(val);
                    if (!val) setNorthRoadLength("");
                  }}
                />
              </View>

              <TextInput
                value={northRoadLength}
                onChangeText={setNorthRoadLength}
                placeholder="Enter Road Length (Feet)"
                keyboardType="numeric"
                style={[
                  styles.input,
                  !northRoad && { backgroundColor: "#F3F4F6", opacity: 0.6 },
                ]}
                editable={northRoad}
              />

              {/* ================= SOUTH SIDE ================= */}

              <Text style={styles.label}>Property Length South Side</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter South Side Length"
                value={southSide}
                onChangeText={setSouthSide}
              />

              <Text style={styles.label}>Government Road On South Side</Text>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>Government Road Available</Text>

                <Switch
                  value={southRoad}
                  onValueChange={(val) => {
                    setSouthRoad(val);
                    if (!val) setSouthRoadLength("");
                  }}
                />
              </View>

              <TextInput
                value={southRoadLength}
                onChangeText={setSouthRoadLength}
                placeholder="Enter Road Length (Feet)"
                keyboardType="numeric"
                style={[
                  styles.input,
                  !southRoad && { backgroundColor: "#F3F4F6", opacity: 0.6 },
                ]}
                editable={southRoad}
              />
            </View>

            {/* Owner name */}

            <View style={styles.card}>
              <Text style={styles.label}>
                Property Owner Name /संपत्ति मालिक का नाम
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Enter Owner Name"
                value={measurement}
                onChangeText={setMeasurement}
              />

              {/* Owner Mobile */}

              <Text style={styles.label}>
                Property Owner Mobile Number/संपत्ति मालिक का मोबाइल नंबर{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                keyboardType="phone-pad"
                placeholder="Enter Mobile Number"
                value={ownerMobile}
                onChangeText={setOwnerMobile}
              />

              {/* Total Owners */}

              <Text style={styles.label}>
                Property Total Owners/संपत्ति के कुल मालिक{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={totalOwners}
                  onValueChange={(value) => setTotalOwners(value)}
                >
                  <Picker.Item label="Select Owners" value="" />
                  <Picker.Item label="1" value="1" />
                  <Picker.Item label="2" value="2" />
                  <Picker.Item label="3" value="3" />
                  <Picker.Item label="4" value="4" />
                  <Picker.Item label="5" value="5" />
                  <Picker.Item label="Other" value="Other" />
                </Picker>
              </View>

              {/* Contact Time */}

              <Text style={styles.label}>
                Owner Contact Time/मालिक से संपर्क का समय{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Example 10AM - 6PM"
                value={contactTime}
                onChangeText={setContactTime}
              />

              <Text style={styles.label}>
                Property Sale Value / Rent Demand/संपत्ति का विक्रय मूल्य /
                किराए की मांग{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Enter Sale Value/ Rent Demand"
                value={saleValue}
                onChangeText={setSaleValue}
              />

              <Text style={styles.label}>
                Area Measurement/क्षेत्रफल की माप{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={yard2}
                  onValueChange={(value) => setYard2(value)}
                >
                  <Picker.Item label="Sq.Yard" value="Sq.Yard" />

                  <Picker.Item label="Sq.Mtr" value="Sq.Mtr" />

                  <Picker.Item label="Sq Feet" value="Sq Feet" />
                </Picker>
              </View>

              {/* Possession */}

              <Text style={styles.label}>
                Possession Period After Agreement/एग्रीमेंट के बाद कब्जा देने की
                अवधि{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Example 30 Days"
                value={possessionPeriod}
                onChangeText={setPossessionPeriod}
              />
            </View>

            {/* Legal Document */}

            <View style={styles.card}>
              <Text style={styles.label}>
                Property Owner Legal Document/संपत्ति मालिक के कानूनी
                दस्तावेज{" "}
              </Text>

              <View style={styles.checkboxContainer}>
                <CheckBox
                  value={legalDocument}
                  onValueChange={setLegalDocument}
                  color={legalDocument ? "#7C3AED" : undefined}
                />
              </View>

              {/* Chain Position */}

              <Text style={styles.label}>
                Property Chain Position/संपत्ति की चेन की स्थिति{" "}
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={chainPosition}
                  onValueChange={(value) => setChainPosition(value)}
                >
                  <Picker.Item label="Select Option" value="" />

                  <Picker.Item label="Available" value="Available" />

                  <Picker.Item label="Not Available" value="Not Available" />
                </Picker>
              </View>

              {/* Property Image */}

              <Text style={styles.label}>Upload Property Image  <Text style={styles.required}> *</Text></Text>

              <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
                <Text style={styles.uploadText}>Select Image</Text>
              </TouchableOpacity>

              {propertyImages.map((item, index) => (
                <Image
                  key={index}
                  source={{
                    uri: item.uri,
                  }}
                  style={styles.previewImage}
                />
              ))}

              {/* Property Video */}

              <Text style={styles.label}>Upload Property Video  <Text style={styles.required}> *</Text></Text>

              <TouchableOpacity style={styles.uploadButton} onPress={pickVideo}>
                <Text style={styles.uploadText}>Select Video</Text>
              </TouchableOpacity>

              {propertyVideos.length > 0 && (
                <Text style={styles.videoText}>
                  {propertyVideos.length} Videos Selected
                </Text>
              )}

              <Text style={styles.label}>
                Property Listing Type/संपत्ति सूचीकरण का प्रकार
                 <Text style={styles.required}> *</Text>
              </Text>

              <View style={styles.pickerBox}>
                <Picker
                  selectedValue={propertyType}
                  onValueChange={(value) => {
                    setPropertyType(value);

                    setOwnerContactType("");
                    setDealerType("");

                    // 🔥 OPEN MODAL WHEN DEALER SELECTED
                    if (value === "Dealer") {
                      setDealerModalVisible(true);
                    }
                  }}
                >
                  <Picker.Item label="Select Type" value="" />
                  <Picker.Item label="Owner" value="Owner" />
                  <Picker.Item label="Property Dealer" value="Dealer" />
                </Picker>
              </View>

              {/* OWNER SECTION */}
              {propertyType === "Owner" && (
                <>
                  <Text style={styles.label}>
                    Contact Preference/संपर्क की प्राथमिकता
                  </Text>

                  <View style={styles.pickerBox}>
                    <Picker
                      selectedValue={ownerContactType}
                      onValueChange={setOwnerContactType}
                    >
                      <Picker.Item label="Select Option" value="" />
                      <Picker.Item label="Direct Call" value="Direct Call" />
                      <Picker.Item label="Chat" value="Chat" />
                      <Picker.Item label="Both" value="Both" />
                    </Picker>
                  </View>
                </>
              )}

              {/* DEALER SECTION */}
              {propertyType === "Dealer" && (
                <>
                  <Text style={styles.label}>Dealer Option/डीलर विकल्प</Text>

                  <View style={styles.pickerBox}>
                    <Picker
                      selectedValue={dealerType}
                      onValueChange={setDealerType}
                    >
                      <Picker.Item label="Select Option" value="" />
                      <Picker.Item label="Show All/Public" value="All" />
                      <Picker.Item label="Self" value="Self" />
                    </Picker>
                  </View>
                </>
              )}

              {/* 🔥 DEALER MODAL */}
              <Modal
                visible={dealerModalVisible}
                transparent
                animationType="slide"
              >
                <View style={styles.modalOverlay}>
                  <View style={styles.modalBox}>
                    {/* 🔥 CLOSE ICON TOP RIGHT */}
                    <TouchableOpacity
                      onPress={() => setDealerModalVisible(false)}
                      style={styles.closeIcon}
                    >
                      <Ionicons name="close" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.modalTitle}>Dealer Details</Text>

                    <TextInput
                      placeholder="Dealer FirmName"
                      value={dealerFirmName}
                      onChangeText={setDealerFirmName}
                      style={styles.modalInput}
                    />

                    <TextInput
                      placeholder="Firm Since"
                      value={dealerEstablishedYear}
                      onChangeText={setDealerEstablishedYear}
                      style={styles.modalInput}
                    />

                    <TextInput
                      placeholder="state"
                      value={dealerState}
                      onChangeText={setDealerState}
                      style={styles.modalInput}
                    />

                    <TextInput
                      placeholder="district"
                      value={dealerDistrict}
                      onChangeText={setDealerDistrict}
                      style={styles.modalInput}
                    />

                    <TextInput
                      placeholder="tehsil"
                      value={dealerTehsil}
                      onChangeText={setDealerTehsil}
                      style={styles.modalInput}
                    />

                    {/* BUTTON */}
                    <TouchableOpacity
                      style={styles.modalBtn}
                      onPress={() => setDealerModalVisible(false)}
                    >
                      <Text style={styles.modalBtnText}>Save</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </Modal>

              {/* Remarks */}

              <Text style={styles.label}>Additional Remarks</Text>

              <TextInput
                style={styles.textArea}
                multiline
                numberOfLines={5}
                placeholder="Enter Additional Remarks"
                value={remarks}
                onChangeText={setRemarks}
              />
            </View>
            <View style={{ marginVertical: 15 }}>
              <View
                style={{ flexDirection: "row", alignItems: "center" }}
              ></View>
              {/* Checkbox */}
              <CheckBox
                value={legalDocument1}
                onValueChange={setLegalDocument1}
                tintColors={{ true: "#7C3AED", false: "#ddd" }}
              />

              {/* Label + Clickable Text */}
              <Text style={{ marginLeft: 8, fontSize: 14, color: "#444" }}>
                I Agree{" "}
              </Text>
              <TouchableOpacity
                onPress={() => router.push("/privacypolicy")} // 👈 aapka terms page ka route
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "700",
                    color: "#7C3AED",
                  }}
                >
                  Read Document
                </Text>
              </TouchableOpacity>
            </View>

            {/* Submit */}

            <TouchableOpacity
              style={[
                styles.submitButton,
                { backgroundColor: legalDocument1 ? "#7C3AED" : "#ccc" }, // active/inactive color
              ]}
              onPress={submitProperty}
              disabled={!legalDocument1 || isLoading} // disable until checked
            >
              <Text style={styles.submitText}>
                {isLoading ? "Saving..." : "Submit Property"}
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

  header: {
    backgroundColor: "#7C3AED",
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
    color: "rgba(255,255,255,0.8)",
    marginTop: 5,
    fontSize: 14,
  },

  content: {
    padding: 15,
    paddingBottom: 40,
  },

  label: { fontSize: 14, fontWeight: "600", marginBottom: 8 },
  checkboxContainer: { marginBottom: 15 },
  submitButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  submitText: { color: "#fff", fontWeight: "700" },

  /*   label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
    marginTop: 12,
  }, */

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 15,
    height: 55,
  },

  pickerBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },

  uploadButton: {
    backgroundColor: "#d6b1fd",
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
    height: 220,
    borderRadius: 15,
    marginTop: 10,
  },

  videoText: {
    marginTop: 10,
    color: "green",
    fontWeight: "600",
  },

  textArea: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 15,
    textAlignVertical: "top",
    minHeight: 120,
  },

  submitButton: {
    backgroundColor: "#7C3AED",
    height: 58,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 40,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#F3E8FF",

    padding: 15,

    borderRadius: 14,

    marginBottom: 15,

    borderWidth: 1,
    borderColor: "#DDD6FE",
  },

  switchText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6D28D9",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)", // 🔥 dark blur background
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,

    // shadow (iOS + Android)
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
    color: "#6D28D9",
  },

  modalInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },

  modalBtn: {
    backgroundColor: "#6D28D9",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  modalBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },

  closeIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
    padding: 5,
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
