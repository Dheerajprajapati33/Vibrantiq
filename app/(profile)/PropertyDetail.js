import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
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

import { useUpdatePropertyMutation } from "../../redux/property/propertyApi";

export default function PropertyDetail() {
  const { property } = useLocalSearchParams();
  const data = JSON.parse(property);

  // States for editable fields
  const [PropertyState, setPropertyState] = useState(data.PropertyState || "");
  const [PropertyCity, setPropertyCity] = useState(data.PropertyCity || "");
  const [PropertyTehsil, setPropertyTehsil] = useState(
    data.PropertyTehsil || "",
  );
  const [Landmark, setLandmark] = useState(data.Landmark || "");
  const [PinCode, setPinCode] = useState(data.PinCode || "");
  const [NatureOfProperty, setNatureOfProperty] = useState(
    data.NatureOfProperty || "",
  );
  const [PropertyTotalArea, setPropertyTotalArea] = useState(
    data.PropertyTotalArea || "",
  );
  const [PropertyLengthEastSide, setPropertyLengthEastSide] = useState(
    data.PropertyLengthEastSide || "",
  );
  const [GovernmentRoadOnEastSide, setGovernmentRoadOnEastSide] = useState(
    data.GovernmentRoadOnEastSide || "",
  );
  const [PropertyLengthWestSide, setPropertyLengthWestSide] = useState(
    data.PropertyLengthWestSide || "",
  );
  const [GovernmentRoadOnWestSide, setGovernmentRoadOnWestSide] = useState(
    data.GovernmentRoadOnWestSide || "",
  );
  const [PropertyLengthNorthSide, setPropertyLengthNorthSide] = useState(
    data.PropertyLengthNorthSide || "",
  );
  const [GovernmentRoadOnNorthSide, setGovernmentRoadOnNorthSide] = useState(
    data.GovernmentRoadOnNorthSide || "",
  );
  const [PropertyLengthSouthSide, setPropertyLengthSouthSide] = useState(
    data.PropertyLengthSouthSide || "",
  );
  const [GovernmentRoadOnSouthSide, setGovernmentRoadOnSouthSide] = useState(
    data.GovernmentRoadOnSouthSide || "",
  );
  const [PropertyOwnerMobileNumber, setPropertyOwnerMobileNumber] = useState(
    data.PropertyOwnerMobileNumber || "",
  );
  const [PropertyTotalOwners, setPropertyTotalOwners] = useState(
    data.PropertyTotalOwners || "",
  );
  const [OwnerContactTime, setOwnerContactTime] = useState(
    data.OwnerContactTime || "",
  );
  const [PropertySaleValue, setPropertySaleValue] = useState(
    data.PropertySaleValue || "",
  );
  const [PossessionPeriodAfterAgreement, setPossessionPeriodAfterAgreement] =
    useState(data.PossessionPeriodAfterAgreement || "");
  const [PropertyOwnerLegalDocument, setPropertyOwnerLegalDocument] = useState(
    data.PropertyOwnerLegalDocument || "No",
  );
  const [AdditionalRemarks, setAdditionalRemarks] = useState(
    data.AdditionalRemarks || "",
  );

  const images = [
    data.PropertyImage,
    data.PropertyImage1,
    data.PropertyImage2,
    data.PropertyImage3,
    data.PropertyImage4,
  ].filter(Boolean);
  const videos = [data.PropertyVideo, data.PropertyVideo1].filter(Boolean);

  const [updateProperty, { isLoading }] = useUpdatePropertyMutation(); // ✅ Update API hook

  const handleUpdate = async () => {
    try {
      const response = await updateProperty({
        Id: data.Id,
        Phone: data.Phone,
        PropertyState,
        PropertyCity,
        PropertyTehsil,
        Landmark,
        PinCode,
        NatureOfProperty,
        PropertyTotalArea,
        PropertyLengthEastSide,
        GovernmentRoadOnEastSide,
        PropertyLengthWestSide,
        GovernmentRoadOnWestSide,
        PropertyLengthNorthSide,
        GovernmentRoadOnNorthSide,
        PropertyLengthSouthSide,
        GovernmentRoadOnSouthSide,
        PropertyOwnerMobileNumber,
        PropertyTotalOwners,
        OwnerContactTime,
        PropertySaleValue,
        PossessionPeriodAfterAgreement,
        PropertyOwnerLegalDocument,
        AdditionalRemarks,

        PropertyChainPosition: data.PropertyChainPosition,
        OwnersDealer: data.OwnersDealer,
        ChatCall: data.ChatCall,
        ShowSelfAll: data.ShowSelfAll,
        TypeSaleRent: data.TypeSaleRent,
        Yard1: data.Yard1,
        Yard2: data.Yard2,
        Address1: data.Address1,
        Address2: data.Address2,
        Address3: data.Address3,
        WardNo: data.WardNo,
        LatLong: data.LatLong,
        Measurement: data.Measurement,
        DealerFirmName: data.DealerFirmName,
        DealerEstablishedYear: data.DealerEstablishedYear,
        DealerAddress: data.DealerAddress,
        State: data.State,
        District: data.District,
        Tehsil: data.Tehsil,
      }).unwrap();

      //console.log("UPDATE RESPONSE =>", response);
      Alert.alert("Success", "Property updated successfully!");
    } catch (error) {
      console.log("UPDATE ERROR =>", error);
      Alert.alert("Error", "Failed to update property");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons
          name="chevron-back"
          size={28}
          color="#020202"
          onPress={() => router.back()}
        />
        <Text style={styles.headerTitle}>Property Details</Text>
        <View style={{ width: 28 }} />
      </View>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={{ padding: 15 }}>
          {/* Images */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 15 }}
          >
            {images.map((img, idx) => (
              <Image
                key={idx}
                source={{
                  uri: `https://multimedia.anklegaming.biz/image/${img}`,
                }}
                style={styles.image}
              />
            ))}
          </ScrollView>

         
          {/* Property Info */}
          <View style={styles.card}>
            <Text style={styles.title}>Property Info</Text>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>State</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyState}
                onChangeText={setPropertyState}
                placeholder="State"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>City</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyCity}
                onChangeText={setPropertyCity}
                placeholder="City"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Tehsil</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyTehsil}
                onChangeText={setPropertyTehsil}
                placeholder="Tehsil"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Landmark</Text>

              <TextInput
                style={styles.editInput}
                value={Landmark}
                onChangeText={setLandmark}
                placeholder="Landmark"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Pin Code</Text>

              <TextInput
                style={styles.editInput}
                value={PinCode}
                onChangeText={setPinCode}
                placeholder="PinCode"
                keyboardType="number-pad"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Property Type</Text>

              <TextInput
                style={styles.editInput}
                value={NatureOfProperty}
                onChangeText={setNatureOfProperty}
                placeholder="Type"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Total Area</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyTotalArea}
                onChangeText={setPropertyTotalArea}
                placeholder="Area"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Length East</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyLengthEastSide}
                onChangeText={setPropertyLengthEastSide}
                placeholder="Length East"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Length West</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyLengthWestSide}
                onChangeText={setPropertyLengthWestSide}
                placeholder="Length West"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Length North</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyLengthNorthSide}
                onChangeText={setPropertyLengthNorthSide}
                placeholder="Length North"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Length South</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyLengthSouthSide}
                onChangeText={setPropertyLengthSouthSide}
                placeholder="Length South"
              />
            </View>
          </View>

       
          {/* Owner Info */}
          <View style={styles.card}>
            <Text style={styles.title}>Owner Info</Text>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Owner Mobile</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyOwnerMobileNumber}
                onChangeText={setPropertyOwnerMobileNumber}
                placeholder="Mobile"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Total Owners</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyTotalOwners}
                onChangeText={setPropertyTotalOwners}
                placeholder="Total Owners"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Contact Time</Text>

              <TextInput
                style={styles.editInput}
                value={OwnerContactTime}
                onChangeText={setOwnerContactTime}
                placeholder="Contact Time"
              />
            </View>

            <View style={styles.editRow}>
              <Text style={styles.editLabel}>Legal Document</Text>

              <TextInput
                style={styles.editInput}
                value={PropertyOwnerLegalDocument}
                onChangeText={setPropertyOwnerLegalDocument}
                placeholder="Legal Document"
              />
            </View>
          </View>

          {/* Additional Info */}
          <View style={styles.card}>
            <Text style={styles.title}>Additional Details</Text>
            <TextInput
              style={styles.input}
              value={AdditionalRemarks}
              onChangeText={setAdditionalRemarks}
              placeholder="Remarks"
            />
          </View>

          {/* Update Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Updating..." : "Update Property"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F5FF" },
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
  headerTitle: { fontSize: 20, fontWeight: "700", color: "#060606" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 5,
  },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 8 },
  input: {
    backgroundColor: "#F1F5F9",
    padding: 10,
    marginBottom: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  image: { width: 250, height: 150, borderRadius: 12, marginRight: 10 },
  button: {
    backgroundColor: "#7C3AED",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});
