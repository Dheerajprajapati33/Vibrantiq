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

import { useUpdateCourtCaseMutation } from "../../redux/CourtCase/CaseApi";

export default function CourtCaseDetail() {
  const { caseData } = useLocalSearchParams();

  let data = {};

  try {
    data = caseData ? JSON.parse(caseData) : {};
  } catch (error) {
    console.log("CASE DETAIL PARSE ERROR", error);
  }

  // Address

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

  // Case Information

  const [CourtName, setCourtName] = useState(data.CourtName || "");

  const [PetitionerName, setPetitionerName] = useState(
    data.PetitionerName || "",
  );

  const [PetitionerFullAddress, setPetitionerFullAddress] = useState(
    data.PetitionerFullAddress || "",
  );

  const [RespondentName, setRespondentName] = useState(
    data.RespondentName || "",
  );

  const [RespondentFullAddress, setRespondentFullAddress] = useState(
    data.RespondentFullAddress || "",
  );

  const [CasePastDate, setCasePastDate] = useState(data.CasePastDate || "");

  const [CaseFutureDate, setCaseFutureDate] = useState(
    data.CaseFutureDate || "",
  );

  const [CaseStage, setCaseStage] = useState(data.CaseStage || "");

  // Advocate Details

  const [PetitionerAdvocateName, setPetitionerAdvocateName] = useState(
    data.PetitionerAdvocateName || "",
  );

  const [PetitionerAdvocateMobile, setPetitionerAdvocateMobile] = useState(
    data.PetitionerAdvocateMobile || "",
  );

  const [RespondentAdvocateName, setRespondentAdvocateName] = useState(
    data.RespondentAdvocateName || "",
  );

  const [RespondentAdvocateMobile, setRespondentAdvocateMobile] = useState(
    data.RespondentAdvocateMobile || "",
  );

  const [CaseSearchPreference, setCaseSearchPreference] = useState(
    data.CaseSearchPreference || "",
  );

  const [ConsentAccepted, setConsentAccepted] = useState(
    data.ConsentAccepted || "",
  );

  const [updateCourtCase, { isLoading }] = useUpdateCourtCaseMutation();

  const handleUpdate = async () => {
    try {
      const response = await updateCourtCase({
        id: data.id,

        phone: data.Phone || "",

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

        courtName: CourtName,

        petitionerName: PetitionerName,

        petitionerFullAddress: PetitionerFullAddress,

        respondentName: RespondentName,

        respondentFullAddress: RespondentFullAddress,

        casePastDate: CasePastDate,

        caseFutureDate: CaseFutureDate,

        caseStage: CaseStage,

        petitionerAdvocateName: PetitionerAdvocateName,

        petitionerAdvocateMobile: PetitionerAdvocateMobile,

        respondentAdvocateName: RespondentAdvocateName,

        respondentAdvocateMobile: RespondentAdvocateMobile,

        caseSearchPreference: CaseSearchPreference,

        consentAccepted: ConsentAccepted,

        createdDate: data.CreatedDate || "",

        extra1: data.Extra1 || "",

        extra2: data.Extra2 || "",

        extra3: data.Extra3 || "",

        updatedDate: new Date().toISOString(),
      }).unwrap();

      console.log("UPDATE CASE RESPONSE =>", response);

      Alert.alert("Success", "Court case updated successfully!");
    } catch (error) {
      console.log("UPDATE CASE ERROR =>", error);

      Alert.alert("Error", "Case update failed");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Court Case Details</Text>

        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topCard}>
            <View style={styles.iconBox}>
              <Ionicons name="document-text" size={32} color="#fff" />
            </View>

            <View>
              <Text style={styles.topTitle}>Case #{data.id || "-"}</Text>

              <Text style={styles.topName}>{CourtName || "Court Case"}</Text>

              <Text style={styles.topSub}>{CaseStage || "Case Stage"}</Text>
            </View>
          </View>

          <Card title="Court Information">
            <InputRow
              label="Court Name"
              value={CourtName}
              setValue={setCourtName}
            />

            <InputRow
              label="Case Stage"
              value={CaseStage}
              setValue={setCaseStage}
            />

            <InputRow
              label="Past Date"
              value={CasePastDate}
              setValue={setCasePastDate}
            />

            <InputRow
              label="Future Date"
              value={CaseFutureDate}
              setValue={setCaseFutureDate}
            />
          </Card>

          <Card title="Petitioner Information">
            <InputRow
              label="Petitioner Name"
              value={PetitionerName}
              setValue={setPetitionerName}
            />

            <InputRow
              label="Full Address"
              value={PetitionerFullAddress}
              setValue={setPetitionerFullAddress}
              multiline
            />
          </Card>

          <Card title="Respondent Information">
            <InputRow
              label="Respondent Name"
              value={RespondentName}
              setValue={setRespondentName}
            />

            <InputRow
              label="Full Address"
              value={RespondentFullAddress}
              setValue={setRespondentFullAddress}
              multiline
            />
          </Card>

          <Card title="Advocate Information">
            <InputRow
              label="Petitioner Advocate"
              value={PetitionerAdvocateName}
              setValue={setPetitionerAdvocateName}
            />

            <InputRow
              label="Petitioner Mobile"
              value={PetitionerAdvocateMobile}
              setValue={setPetitionerAdvocateMobile}
            />

            <InputRow
              label="Respondent Advocate"
              value={RespondentAdvocateName}
              setValue={setRespondentAdvocateName}
            />

            <InputRow
              label="Respondent Mobile"
              value={RespondentAdvocateMobile}
              setValue={setRespondentAdvocateMobile}
            />
          </Card>

          <Card title="Location Information">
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
              label="Google Location"
              value={GoogleLocation}
              setValue={setGoogleLocation}
              multiline
            />
          </Card>

          <Card title="Other Information">
            <InputRow
              label="Search Preference"
              value={CaseSearchPreference}
              setValue={setCaseSearchPreference}
            />

            <InputRow
              label="Consent"
              value={ConsentAccepted}
              setValue={setConsentAccepted}
            />
          </Card>

          <TouchableOpacity
            style={styles.button}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Updating..." : "Update Court Case"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Card({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      {children}
    </View>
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
  },

  topCard: {
    backgroundColor: "#7C3AED",
    padding: 18,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  iconBox: {
    width: 60,
    height: 60,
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
    marginTop: 5,
    fontSize: 15,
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
