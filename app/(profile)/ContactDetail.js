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

import { useUpdateContactMutation } from "../../redux/contact/ContactApi";

export default function ContactDetail() {
  const { contact } = useLocalSearchParams();

  let data = {};

  try {
    data = contact ? JSON.parse(contact) : {};
  } catch (error) {
    console.log("CONTACT DETAIL ERROR =>", error);
  }

  // Address

  const [ContactShowOption, setContactShowOption] = useState(
    data.ContactShowOption || "",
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

  // Personal Details

  const [Name, setName] = useState(data.Name || "");

  const [FatherName, setFatherName] = useState(data.FatherName || "");

  const [EmailAddress, setEmailAddress] = useState(data.EmailAddress || "");

  const [Post, setPost] = useState(data.Post || "");

  const [PostingDate, setPostingDate] = useState(data.PostingDate || "");

  // Qualification

  const [SelfQualification, setSelfQualification] = useState(
    data.SelfQualification || "",
  );

  const [QualificationFigurePercentage, setQualificationFigurePercentage] =
    useState(data.QualificationFigurePercentage || "");

  const [DegreeNameAndDetails, setDegreeNameAndDetails] = useState(
    data.DegreeNameAndDetails || "",
  );

  // Occupation

  const [SelfOccupationServiceDetail, setSelfOccupationServiceDetail] =
    useState(data.SelfOccupationServiceDetail || "");

  const [SelfOrganisationName, setSelfOrganisationName] = useState(
    data.SelfOrganisationName || "",
  );

  const [SelfOrganisationEmail, setSelfOrganisationEmail] = useState(
    data.SelfOrganisationEmail || "",
  );

  const [SelfOrganisationWorkPostDetail, setSelfOrganisationWorkPostDetail] =
    useState(data.SelfOrganisationWorkPostDetail || "");

  const [DirectContactOption, setDirectContactOption] = useState(
    data.DirectContactOption || "",
  );

  const [ConsentAccepted, setConsentAccepted] = useState(
    data.ConsentAccepted || "",
  );

  const [updateContact, { isLoading }] = useUpdateContactMutation();

  const handleUpdate = async () => {
    try {
      const response = await updateContact({
        id: data.id,

        phone: data.Phone || "",

        contactShowOption: ContactShowOption,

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

        name: Name,

        fatherName: FatherName,

        emailAddress: EmailAddress,

        post: Post,

        postingDate: PostingDate,

        selfQualification: SelfQualification,

        qualificationFigurePercentage: QualificationFigurePercentage,

        degreeNameAndDetails: DegreeNameAndDetails,

        selfOccupationServiceDetail: SelfOccupationServiceDetail,

        selfOrganisationName: SelfOrganisationName,

        selfOrganisationEmail: SelfOrganisationEmail,

        selfOrganisationWorkPostDetail: SelfOrganisationWorkPostDetail,

        directContactOption: DirectContactOption,

        consentAccepted: ConsentAccepted,

        createdDate: data.CreatedDate || "",

        extra1: data.Extra1 || "",

        extra2: data.Extra2 || "",

        extra3: data.Extra3 || "",

        updatedDate: new Date().toISOString(),
      }).unwrap();

      console.log("UPDATE CONTACT RESPONSE =>", response);

      Alert.alert("Success", "Contact updated successfully!");
    } catch (error) {
      console.log("UPDATE CONTACT ERROR =>", error);

      Alert.alert("Error", "Contact update failed");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Contact Details</Text>

        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topCard}>
            <View style={styles.iconBox}>
              <Ionicons name="person" size={32} color="#fff" />
            </View>

            <View>
              <Text style={styles.topTitle}>Contact #{data.id || "-"}</Text>

              <Text style={styles.topName}>{Name || "-"}</Text>

              <Text style={styles.topSub}>{Post || "Contact"}</Text>
            </View>
          </View>

          <Card title="Personal Information">
            <InputRow label="Name" value={Name} setValue={setName} />

            <InputRow
              label="Father Name"
              value={FatherName}
              setValue={setFatherName}
            />

            <InputRow
              label="Email"
              value={EmailAddress}
              setValue={setEmailAddress}
            />

            <InputRow label="Post" value={Post} setValue={setPost} />

            <InputRow
              label="Posting Date"
              value={PostingDate}
              setValue={setPostingDate}
            />
          </Card>

          <Card title="Qualification Details">
            <InputRow
              label="Qualification"
              value={SelfQualification}
              setValue={setSelfQualification}
            />

            <InputRow
              label="Percentage"
              value={QualificationFigurePercentage}
              setValue={setQualificationFigurePercentage}
            />

            <InputRow
              label="Degree Details"
              value={DegreeNameAndDetails}
              setValue={setDegreeNameAndDetails}
              multiline
            />
          </Card>

          <Card title="Occupation Details">
            <InputRow
              label="Occupation"
              value={SelfOccupationServiceDetail}
              setValue={setSelfOccupationServiceDetail}
              multiline
            />

            <InputRow
              label="Organisation"
              value={SelfOrganisationName}
              setValue={setSelfOrganisationName}
            />

            <InputRow
              label="Organisation Email"
              value={SelfOrganisationEmail}
              setValue={setSelfOrganisationEmail}
            />

            <InputRow
              label="Work Detail"
              value={SelfOrganisationWorkPostDetail}
              setValue={setSelfOrganisationWorkPostDetail}
              multiline
            />
          </Card>

          <Card title="Address Information">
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
              label="Show Option"
              value={ContactShowOption}
              setValue={setContactShowOption}
            />

            <InputRow
              label="Contact Option"
              value={DirectContactOption}
              setValue={setDirectContactOption}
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
              {isLoading ? "Updating..." : "Update Contact"}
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
    fontWeight: "600",
    marginTop: 5,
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
