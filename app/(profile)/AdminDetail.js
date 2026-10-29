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

import { useUpdateGroupAdminMutation } from "../../redux/groupadmin/adminApi";

export default function AdminDetail() {
  const { admin } = useLocalSearchParams();

  let data = {};

  try {
    data = admin ? JSON.parse(admin) : {};
  } catch (error) {
    console.log("ADMIN DETAIL ERROR =>", error);
  }

  // Admin Information

  const [GroupAdminName, setGroupAdminName] = useState(
    data.GroupAdminName || "",
  );

  const [GroupAdminWorkPost, setGroupAdminWorkPost] = useState(
    data.GroupAdminWorkPost || "",
  );

  const [GroupAdminMobileNumber, setGroupAdminMobileNumber] = useState(
    data.GroupAdminMobileNumber || "",
  );

  const [GroupAdminSelfCode, setGroupAdminSelfCode] = useState(
    data.GroupAdminSelfCode || "",
  );

  const [OrganisationCode, setOrganisationCode] = useState(
    data.OrganisationCode || "",
  );

  // Upper Authority

  const [UpperAuthorityName, setUpperAuthorityName] = useState(
    data.UpperAuthorityName || "",
  );

  const [UpperAuthorityPostDesignation, setUpperAuthorityPostDesignation] =
    useState(data.UpperAuthorityPostDesignation || "");

  const [UpperAuthorityMobileNumber, setUpperAuthorityMobileNumber] = useState(
    data.UpperAuthorityMobileNumber || "",
  );

  const [UpperAuthorityEmailAddress, setUpperAuthorityEmailAddress] = useState(
    data.UpperAuthorityEmailAddress || "",
  );

  // Lower Authority

  const [LowerAuthorityName, setLowerAuthorityName] = useState(
    data.LowerAuthorityName || "",
  );

  const [LowerAuthorityPostDesignation, setLowerAuthorityPostDesignation] =
    useState(data.LowerAuthorityPostDesignation || "");

  const [LowerAuthorityMobileNumber, setLowerAuthorityMobileNumber] = useState(
    data.LowerAuthorityMobileNumber || "",
  );

  const [LowerAuthorityEmailAddress, setLowerAuthorityEmailAddress] = useState(
    data.LowerAuthorityEmailAddress || "",
  );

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

  const [ConsentAccepted, setConsentAccepted] = useState(
    data.ConsentAccepted || "",
  );

  const [updateGroupAdmin, { isLoading }] = useUpdateGroupAdminMutation();

  const handleUpdate = async () => {
    try {
      const response = await updateGroupAdmin({
        id: data.id,

        phone: data.Phone || "",

        groupAdminName: GroupAdminName,

        groupAdminWorkPost: GroupAdminWorkPost,

        groupAdminMobileNumber: GroupAdminMobileNumber,

        groupAdminSelfCode: GroupAdminSelfCode,

        organisationCode: OrganisationCode,

        upperAuthorityName: UpperAuthorityName,

        upperAuthorityPostDesignation: UpperAuthorityPostDesignation,

        upperAuthorityMobileNumber: UpperAuthorityMobileNumber,

        upperAuthorityEmailAddress: UpperAuthorityEmailAddress,

        lowerAuthorityName: LowerAuthorityName,

        lowerAuthorityPostDesignation: LowerAuthorityPostDesignation,

        lowerAuthorityMobileNumber: LowerAuthorityMobileNumber,

        lowerAuthorityEmailAddress: LowerAuthorityEmailAddress,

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

        consentAccepted: ConsentAccepted,

        createdDate: data.CreatedDate || "",

        extra1: data.Extra1 || "",

        extra2: data.Extra2 || "",

        extra3: data.Extra3 || "",

        updatedDate: new Date().toISOString(),
      }).unwrap();

      console.log("UPDATE ADMIN RESPONSE =>", response);

      Alert.alert("Success", "Group admin updated successfully!");
    } catch (error) {
      console.log("UPDATE ADMIN ERROR =>", error);

      Alert.alert("Error", "Admin update failed");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Group Admin Details</Text>

        <View style={{ width: 28 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topCard}>
            <View style={styles.iconBox}>
              <Ionicons name="people" size={32} color="#fff" />
            </View>

            <View>
              <Text style={styles.topTitle}>Admin #{data.id || "-"}</Text>

              <Text style={styles.topName}>{GroupAdminName || "-"}</Text>

              <Text style={styles.topSub}>
                {GroupAdminWorkPost || "Group Admin"}
              </Text>
            </View>
          </View>

          <Card title="Group Admin Information">
            <InputRow
              label="Admin Name"
              value={GroupAdminName}
              setValue={setGroupAdminName}
            />

            <InputRow
              label="Work Post"
              value={GroupAdminWorkPost}
              setValue={setGroupAdminWorkPost}
            />

            <InputRow
              label="Mobile Number"
              value={GroupAdminMobileNumber}
              setValue={setGroupAdminMobileNumber}
            />

            <InputRow
              label="Self Code"
              value={GroupAdminSelfCode}
              setValue={setGroupAdminSelfCode}
            />

            <InputRow
              label="Organisation Code"
              value={OrganisationCode}
              setValue={setOrganisationCode}
            />
          </Card>

          <Card title="Upper Authority">
            <InputRow
              label="Name"
              value={UpperAuthorityName}
              setValue={setUpperAuthorityName}
            />

            <InputRow
              label="Designation"
              value={UpperAuthorityPostDesignation}
              setValue={setUpperAuthorityPostDesignation}
            />

            <InputRow
              label="Mobile"
              value={UpperAuthorityMobileNumber}
              setValue={setUpperAuthorityMobileNumber}
            />

            <InputRow
              label="Email"
              value={UpperAuthorityEmailAddress}
              setValue={setUpperAuthorityEmailAddress}
            />
          </Card>

          <Card title="Lower Authority">
            <InputRow
              label="Name"
              value={LowerAuthorityName}
              setValue={setLowerAuthorityName}
            />

            <InputRow
              label="Designation"
              value={LowerAuthorityPostDesignation}
              setValue={setLowerAuthorityPostDesignation}
            />

            <InputRow
              label="Mobile"
              value={LowerAuthorityMobileNumber}
              setValue={setLowerAuthorityMobileNumber}
            />

            <InputRow
              label="Email"
              value={LowerAuthorityEmailAddress}
              setValue={setLowerAuthorityEmailAddress}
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
              label="Consent"
              value={ConsentAccepted}
              setValue={setConsentAccepted}
            />
          </Card>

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
              {isLoading ? "Updating..." : "Update Group Admin"}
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
