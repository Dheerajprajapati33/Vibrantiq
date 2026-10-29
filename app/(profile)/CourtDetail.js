import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

import {
  Alert,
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

import { useUpdateAdvocateMutation } from "../../redux/advocate/advocateApi";

export default function CourtDetail() {
  const { advocate } = useLocalSearchParams();

  let data = {};

  try {
    data = advocate ? JSON.parse(advocate) : {};
  } catch (error) {
    console.log("COURT DETAIL PARSE ERROR =>", error);
  }

  const [AdvocateName, setAdvocateName] = useState(data.AdvocateName || "");

  const [AdvocateMobileNumber, setAdvocateMobileNumber] = useState(
    data.AdvocateMobileNumber || "",
  );

  const [RegistrationNumber, setRegistrationNumber] = useState(
    data.RegistrationNumber || "",
  );

  const [ServiceCategory, setServiceCategory] = useState(
    data.ServiceCategory || "",
  );

  const [StateName, setStateName] = useState(data.StateName || "");

  const [DistrictName, setDistrictName] = useState(data.DistrictName || "");

  const [TehsilName, setTehsilName] = useState(data.TehsilName || "");

  const [PinCode, setPinCode] = useState(data.PinCode || "");

  const [LocalAddress01, setLocalAddress01] = useState(
    data.LocalAddress01 || "",
  );

  const [LocalAddress02, setLocalAddress02] = useState(
    data.LocalAddress02 || "",
  );

  const [LocalAddress03, setLocalAddress03] = useState(
    data.LocalAddress03 || "",
  );

  const [GoogleLocation, setGoogleLocation] = useState(
    data.GoogleLocation || "",
  );

  const [CourtState, setCourtState] = useState(data.CourtOfficeStateName || "");

  const [CourtDistrict, setCourtDistrict] = useState(
    data.CourtOfficeDistrictName || "",
  );

  const [CourtTehsil, setCourtTehsil] = useState(
    data.CourtOfficeTehsilName || "",
  );

  const [CourtPinCode, setCourtPinCode] = useState(
    data.CourtOfficePinCode || "",
  );

  const [CourtAddress01, setCourtAddress01] = useState(
    data.CourtOfficeLocalAddress01 || "",
  );

  const [CourtLocation, setCourtLocation] = useState(
    data.CourtOfficeGoogleLocation || "",
  );

  const [CourtName, setCourtName] = useState(data.CourtName || "");

  const [ChamberNumber, setChamberNumber] = useState(data.ChamberNumber || "");

  const [TableNumber, setTableNumber] = useState(data.TableNumber || "");

  const [MorningStartTime, setMorningStartTime] = useState(
    data.MorningStartTime || "",
  );

  const [MorningCloseTime, setMorningCloseTime] = useState(
    data.MorningCloseTime || "",
  );

  const [EveningStartTime, setEveningStartTime] = useState(
    data.EveningStartTime || "",
  );

  const [EveningCloseTime, setEveningCloseTime] = useState(
    data.EveningCloseTime || "",
  );

  const [updateAdvocate, { isLoading }] = useUpdateAdvocateMutation();

  const handleUpdate = async () => {
    try {
      const response = await updateAdvocate({
        id: data.id,

        phone: data.Phone || "",

        advocateName: AdvocateName,

        advocateMobileNumber: AdvocateMobileNumber,

        registrationNumber: RegistrationNumber,

        serviceCategory: ServiceCategory,

        stateName: StateName,

        districtName: DistrictName,

        tehsilName: TehsilName,

        pinCode: PinCode,

        localAddress01: LocalAddress01,

        localAddress02: LocalAddress02,

        localAddress03: LocalAddress03,

        localAddress04: data.LocalAddress04 || "",

        localAddress05: data.LocalAddress05 || "",

        googleLocation: GoogleLocation,

        morningStartTime: MorningStartTime,

        morningCloseTime: MorningCloseTime,

        eveningStartTime: EveningStartTime,

        eveningCloseTime: EveningCloseTime,

        courtOfficeStateName: CourtState,

        courtOfficeDistrictName: CourtDistrict,

        courtOfficeTehsilName: CourtTehsil,

        courtOfficePinCode: CourtPinCode,

        courtOfficeLocalAddress01: CourtAddress01,

        courtOfficeLocalAddress02: data.CourtOfficeLocalAddress02 || "",

        courtOfficeLocalAddress03: data.CourtOfficeLocalAddress03 || "",

        courtOfficeLocalAddress04: data.CourtOfficeLocalAddress04 || "",

        courtOfficeLocalAddress05: data.CourtOfficeLocalAddress05 || "",

        courtOfficeGoogleLocation: CourtLocation,

        courtName: CourtName,

        chamberNumber: ChamberNumber,

        tableNumber: TableNumber,

        searchOption: data.SearchOption || "",

        consentAccepted: data.ConsentAccepted || "",

        createdDate: data.CreatedDate || "",

        extra1: data.Extra1 || "",

        extra2: data.Extra2 || "",

        extra3: data.Extra3 || "",

        updatedDate: new Date().toISOString(),
      }).unwrap();

      console.log("UPDATE ADVOCATE RESPONSE =>", response);

      Alert.alert("Success", "Advocate updated successfully!");
    } catch (error) {
      console.log("UPDATE ADVOCATE ERROR =>", error);

      Alert.alert("Error", "Advocate update failed");
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#020202" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Advocate Details</Text>

        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Card */}

          <View style={styles.topCard}>
            <View style={styles.iconBox}>
              <Ionicons name="scale" size={32} color="#fff" />
            </View>

            <View>
              <Text style={styles.topTitle}>Advocate #{data.id || "-"}</Text>

              <Text style={styles.topName}>{AdvocateName || "-"}</Text>

              <Text style={styles.topSub}>{ServiceCategory || "Advocate"}</Text>
            </View>
          </View>

          {/* Advocate Information */}

          <View style={styles.card}>
            <Text style={styles.title}>Advocate Information</Text>

            <InputRow
              label="Advocate Name"
              value={AdvocateName}
              setValue={setAdvocateName}
            />

            <InputRow
              label="Mobile Number"
              value={AdvocateMobileNumber}
              setValue={setAdvocateMobileNumber}
            />

            <InputRow
              label="Registration No"
              value={RegistrationNumber}
              setValue={setRegistrationNumber}
            />

            <InputRow
              label="Service Category"
              value={ServiceCategory}
              setValue={setServiceCategory}
            />
          </View>

          {/* Advocate Address */}

          <View style={styles.card}>
            <Text style={styles.title}>Advocate Address</Text>

            <InputRow label="State" value={StateName} setValue={setStateName} />

            <InputRow
              label="District"
              value={DistrictName}
              setValue={setDistrictName}
            />

            <InputRow
              label="Tehsil"
              value={TehsilName}
              setValue={setTehsilName}
            />

            <InputRow label="Pin Code" value={PinCode} setValue={setPinCode} />

            <InputRow
              label="Address"
              value={LocalAddress01}
              setValue={setLocalAddress01}
              multiline
            />

            <InputRow
              label="Address 2"
              value={LocalAddress02}
              setValue={setLocalAddress02}
              multiline
            />

            <InputRow
              label="Address 3"
              value={LocalAddress03}
              setValue={setLocalAddress03}
              multiline
            />

            <InputRow
              label="Google Location"
              value={GoogleLocation}
              setValue={setGoogleLocation}
              multiline
            />
          </View>

          {/* Court Information */}

          <View style={styles.card}>
            <Text style={styles.title}>Court Information</Text>

            <InputRow
              label="Court Name"
              value={CourtName}
              setValue={setCourtName}
            />

            <InputRow
              label="Court State"
              value={CourtState}
              setValue={setCourtState}
            />

            <InputRow
              label="Court District"
              value={CourtDistrict}
              setValue={setCourtDistrict}
            />

            <InputRow
              label="Court Tehsil"
              value={CourtTehsil}
              setValue={setCourtTehsil}
            />

            <InputRow
              label="Chamber No"
              value={ChamberNumber}
              setValue={setChamberNumber}
            />

            <InputRow
              label="Table No"
              value={TableNumber}
              setValue={setTableNumber}
            />
          </View>

          {/* Court Office Address */}

          <View style={styles.card}>
            <Text style={styles.title}>Court Office Address</Text>

            <InputRow
              label="Court Pin Code"
              value={CourtPinCode}
              setValue={setCourtPinCode}
            />

            <InputRow
              label="Office Address"
              value={CourtAddress01}
              setValue={setCourtAddress01}
              multiline
            />

            <InputRow
              label="Court Location"
              value={CourtLocation}
              setValue={setCourtLocation}
              multiline
            />
          </View>

          {/* Timing */}

          <View style={styles.card}>
            <Text style={styles.title}>Timing</Text>

            <InputRow
              label="Morning Start"
              value={MorningStartTime}
              setValue={setMorningStartTime}
            />

            <InputRow
              label="Morning Close"
              value={MorningCloseTime}
              setValue={setMorningCloseTime}
            />

            <InputRow
              label="Evening Start"
              value={EveningStartTime}
              setValue={setEveningStartTime}
            />

            <InputRow
              label="Evening Close"
              value={EveningCloseTime}
              setValue={setEveningCloseTime}
            />
          </View>

          {/* Update Button */}

          <TouchableOpacity
            style={[
              styles.button,
              isLoading && {
                opacity: 0.6,
              },
            ]}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Updating..." : "Update Advocate"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function InputRow({ label, value, setValue, multiline = false }) {
  return (
    <View style={[styles.row, multiline && styles.multiRow]}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.input, multiline && styles.multiInput]}
        value={String(value ?? "")}
        onChangeText={setValue}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },

  scrollContent: {
    padding: 15,
    paddingBottom: 30,
  },

  topCard: {
    backgroundColor: "#7C3AED",
    padding: 18,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    elevation: 5,
  },

  iconBox: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  topTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  topName: {
    color: "#fff",
    fontSize: 15,
    marginTop: 5,
    fontWeight: "600",
  },

  topSub: {
    color: "#ddd",
    marginTop: 3,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  multiRow: {
    alignItems: "flex-start",
  },

  label: {
    width: "35%",
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
  },

  input: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  multiInput: {
    height: 80,
  },

  button: {
    backgroundColor: "#7C3AED",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
