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

import {
  useUpdateMedicalMutation,
} from "../../redux/medical/medicalApi";

export default function MedicalDetail() {
  const { medical } = useLocalSearchParams();

  let data = {};

  try {
    data =
      typeof medical === "string"
        ? JSON.parse(medical)
        : {};
  } catch (error) {
    console.log(
      "MEDICAL PARAM PARSE ERROR =>",
      error
    );

    data = {};
  }

  /*
   * Address states
   */
  const [StateName, setStateName] = useState(
    data.StateName || ""
  );

  const [DistrictName, setDistrictName] =
    useState(data.DistrictName || "");

  const [TehsilName, setTehsilName] =
    useState(data.TehsilName || "");

  const [PinCode, setPinCode] = useState(
    data.PinCode || ""
  );

  const [LocalAddress01, setLocalAddress01] =
    useState(data.LocalAddress01 || "");

  const [LocalAddress02, setLocalAddress02] =
    useState(data.LocalAddress02 || "");

  const [LocalAddress03, setLocalAddress03] =
    useState(data.LocalAddress03 || "");

  const [LocalAddress04, setLocalAddress04] =
    useState(data.LocalAddress04 || "");

  const [LocalAddress05, setLocalAddress05] =
    useState(data.LocalAddress05 || "");

  const [GoogleLocation, setGoogleLocation] =
    useState(data.GoogleLocation || "");

  /*
   * Doctor states
   */
  const [DoctorName, setDoctorName] =
    useState(data.DoctorName || "");

  const [
    IsClinicNameSameAsDoctorName,
    setIsClinicNameSameAsDoctorName,
  ] = useState(
    data.IsClinicNameSameAsDoctorName || ""
  );

  const [Specialist, setSpecialist] =
    useState(data.Specialist || "");

  const [
    ReceptionContactNumber,
    setReceptionContactNumber,
  ] = useState(
    data.ReceptionContactNumber || ""
  );

  /*
   * Timing states
   */
  const [MorningStartTime, setMorningStartTime] =
    useState(data.MorningStartTime || "");

  const [MorningCloseTime, setMorningCloseTime] =
    useState(data.MorningCloseTime || "");

  const [EveningStartTime, setEveningStartTime] =
    useState(data.EveningStartTime || "");

  const [EveningCloseTime, setEveningCloseTime] =
    useState(data.EveningCloseTime || "");

  /*
   * Other states
   */
  const [
    IsAnotherDoctorAvailable,
    setIsAnotherDoctorAvailable,
  ] = useState(
    data.IsAnotherDoctorAvailable || ""
  );

  const [
    DirectContactPreference,
    setDirectContactPreference,
  ] = useState(
    data.DirectContactPreference || ""
  );

  const [SearchOption, setSearchOption] =
    useState(data.SearchOption || "");

  const [
    IsConsentAccepted,
    setIsConsentAccepted,
  ] = useState(data.IsConsentAccepted || "");

  const [Phone, setPhone] = useState(
    data.Phone || ""
  );

  const [CreatedDate, setCreatedDate] =
    useState(data.CreatedDate || "");

  const [Extra1, setExtra1] = useState(
    data.Extra1 || ""
  );

  const [Extra2, setExtra2] = useState(
    data.Extra2 || ""
  );

  const [Extra3, setExtra3] = useState(
    data.Extra3 || ""
  );

  const [
    updateMedical,
    {
      isLoading,
    },
  ] = useUpdateMedicalMutation();

  const handleUpdate = async () => {
    if (!data.id) {
      Alert.alert(
        "Error",
        "Medical record ID nahi mila."
      );

      return;
    }

    try {
      const response = await updateMedical({
        id: data.id,

        stateName: StateName.trim(),
        districtName: DistrictName.trim(),
        tehsilName: TehsilName.trim(),
        pinCode: PinCode.trim(),

        localAddress01:
          LocalAddress01.trim(),

        localAddress02:
          LocalAddress02.trim(),

        localAddress03:
          LocalAddress03.trim(),

        localAddress04:
          LocalAddress04.trim(),

        localAddress05:
          LocalAddress05.trim(),

        googleLocation:
          GoogleLocation.trim(),

        doctorName:
          DoctorName.trim(),

        isClinicNameSameAsDoctorName:
          IsClinicNameSameAsDoctorName.trim(),

        specialist:
          Specialist.trim(),

        receptionContactNumber:
          ReceptionContactNumber.trim(),

        morningStartTime:
          MorningStartTime.trim(),

        morningCloseTime:
          MorningCloseTime.trim(),

        eveningStartTime:
          EveningStartTime.trim(),

        eveningCloseTime:
          EveningCloseTime.trim(),

        isAnotherDoctorAvailable:
          IsAnotherDoctorAvailable.trim(),

        directContactPreference:
          DirectContactPreference.trim(),

        searchOption:
          SearchOption.trim(),

        isConsentAccepted:
          IsConsentAccepted.trim(),

        /*
         * Original created date ko preserve
         * kar rahe hain.
         */
        createdDate:
          CreatedDate.trim(),

        extra1:
          Extra1.trim(),

        extra2:
          Extra2.trim(),

        extra3:
          Extra3.trim(),

        phone:
          Phone.trim(),

        updatedDate:
          new Date().toISOString(),
      }).unwrap();

      console.log(
        "UPDATE MEDICAL RESPONSE =>",
        response
      );

      Alert.alert(
        "Success",
        "Medical record updated successfully!"
      );
    } catch (error) {
      console.log(
        "UPDATE MEDICAL ERROR =>",
        error
      );

      Alert.alert(
        "Error",
        "Failed to update medical record"
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons
            name="chevron-back"
            size={28}
            color="#020202"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Medical Details
        </Text>

        <View style={styles.headerButton} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : "height"
        }
      >
        <ScrollView
          contentContainerStyle={
            styles.scrollContent
          }
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Record Heading */}
          <View style={styles.recordCard}>
            <View style={styles.recordIcon}>
              <Ionicons
                name="medkit"
                size={30}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.recordContent}>
              <Text style={styles.recordTitle}>
                Medical Record #{data.id || "-"}
              </Text>

              <Text style={styles.recordSubtitle}>
                {DoctorName ||
                  "Doctor name not available"}
              </Text>

              <Text style={styles.recordDescription}>
                {Specialist ||
                  "Specialization not available"}
              </Text>
            </View>
          </View>

          {/* Address Information */}
          <View style={styles.card}>
            <Text style={styles.title}>
              Address Information
            </Text>

            <EditableRow
              label="State"
              value={StateName}
              onChangeText={setStateName}
              placeholder="State"
            />

            <EditableRow
              label="District"
              value={DistrictName}
              onChangeText={setDistrictName}
              placeholder="District"
            />

            <EditableRow
              label="Tehsil"
              value={TehsilName}
              onChangeText={setTehsilName}
              placeholder="Tehsil"
            />

            <EditableRow
              label="Pin Code"
              value={PinCode}
              onChangeText={setPinCode}
              placeholder="Pin code"
              keyboardType="number-pad"
              maxLength={6}
            />

            <EditableRow
              label="Address 1"
              value={LocalAddress01}
              onChangeText={setLocalAddress01}
              placeholder="Local address 1"
              multiline
            />

            <EditableRow
              label="Address 2"
              value={LocalAddress02}
              onChangeText={setLocalAddress02}
              placeholder="Local address 2"
              multiline
            />

            <EditableRow
              label="Address 3"
              value={LocalAddress03}
              onChangeText={setLocalAddress03}
              placeholder="Local address 3"
              multiline
            />

            <EditableRow
              label="Address 4"
              value={LocalAddress04}
              onChangeText={setLocalAddress04}
              placeholder="Local address 4"
              multiline
            />

            <EditableRow
              label="Address 5"
              value={LocalAddress05}
              onChangeText={setLocalAddress05}
              placeholder="Local address 5"
              multiline
            />

            <EditableRow
              label="Google Location"
              value={GoogleLocation}
              onChangeText={setGoogleLocation}
              placeholder="Google location"
              multiline
            />
          </View>

          {/* Doctor Information */}
          <View style={styles.card}>
            <Text style={styles.title}>
              Doctor Information
            </Text>

            <EditableRow
              label="Doctor Name"
              value={DoctorName}
              onChangeText={setDoctorName}
              placeholder="Doctor name"
            />

            <EditableRow
              label="Clinic Same"
              value={
                IsClinicNameSameAsDoctorName
              }
              onChangeText={
                setIsClinicNameSameAsDoctorName
              }
              placeholder="Yes or No"
            />

            <EditableRow
              label="Specialist"
              value={Specialist}
              onChangeText={setSpecialist}
              placeholder="Specialization"
            />

            <EditableRow
              label="Reception No."
              value={
                ReceptionContactNumber
              }
              onChangeText={
                setReceptionContactNumber
              }
              placeholder="Reception contact"
              keyboardType="phone-pad"
              maxLength={15}
            />

            <EditableRow
              label="Other Doctor"
              value={
                IsAnotherDoctorAvailable
              }
              onChangeText={
                setIsAnotherDoctorAvailable
              }
              placeholder="Yes or No"
            />
          </View>

          {/* Clinic Timing */}
          <View style={styles.card}>
            <Text style={styles.title}>
              Clinic Timings
            </Text>

            <EditableRow
              label="Morning Start"
              value={MorningStartTime}
              onChangeText={setMorningStartTime}
              placeholder="Morning start time"
            />

            <EditableRow
              label="Morning Close"
              value={MorningCloseTime}
              onChangeText={setMorningCloseTime}
              placeholder="Morning close time"
            />

            <EditableRow
              label="Evening Start"
              value={EveningStartTime}
              onChangeText={setEveningStartTime}
              placeholder="Evening start time"
            />

            <EditableRow
              label="Evening Close"
              value={EveningCloseTime}
              onChangeText={setEveningCloseTime}
              placeholder="Evening close time"
            />
          </View>

          {/* Contact Information */}
          <View style={styles.card}>
            <Text style={styles.title}>
              Contact Information
            </Text>

            <EditableRow
              label="Phone"
              value={Phone}
              onChangeText={setPhone}
              placeholder="Registered phone"
              keyboardType="phone-pad"
              maxLength={15}
            />

            <EditableRow
              label="Contact Preference"
              value={
                DirectContactPreference
              }
              onChangeText={
                setDirectContactPreference
              }
              placeholder="Call, chat or both"
            />
          </View>

          {/* Additional Information */}
          <View style={styles.card}>
            <Text style={styles.title}>
              Additional Information
            </Text>

            <EditableRow
              label="Search Option"
              value={SearchOption}
              onChangeText={setSearchOption}
              placeholder="Search option"
            />

            <EditableRow
              label="Consent"
              value={IsConsentAccepted}
              onChangeText={
                setIsConsentAccepted
              }
              placeholder="Yes or No"
            />

            <EditableRow
              label="Created Date"
              value={CreatedDate}
              onChangeText={setCreatedDate}
              placeholder="Created date"
            />

            <EditableRow
              label="Extra 1"
              value={Extra1}
              onChangeText={setExtra1}
              placeholder="Extra 1"
            />

            <EditableRow
              label="Extra 2"
              value={Extra2}
              onChangeText={setExtra2}
              placeholder="Extra 2"
            />

            <EditableRow
              label="Extra 3"
              value={Extra3}
              onChangeText={setExtra3}
              placeholder="Extra 3"
            />

            <View style={styles.updatedDateRow}>
              <Text style={styles.updatedDateLabel}>
                Last Updated
              </Text>

              <Text style={styles.updatedDateValue}>
                {data.UpdatedDate ||
                  "Not available"}
              </Text>
            </View>
          </View>

          {/* Update Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.button,
              isLoading &&
                styles.disabledButton,
            ]}
            onPress={handleUpdate}
            disabled={isLoading}
          >
            <Ionicons
              name="save-outline"
              size={20}
              color="#FFFFFF"
            />

            <Text style={styles.buttonText}>
              {isLoading
                ? "Updating..."
                : "Update Medical"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function EditableRow({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  maxLength,
  multiline = false,
}) {
  return (
    <View
      style={[
        styles.editRow,
        multiline &&
          styles.multilineEditRow,
      ]}
    >
      <Text style={styles.editLabel}>
        {label}
      </Text>

      <TextInput
        style={[
          styles.editInput,
          multiline &&
            styles.multilineInput,
        ]}
        value={String(value ?? "")}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType}
        maxLength={maxLength}
        multiline={multiline}
        textAlignVertical={
          multiline ? "top" : "center"
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  keyboardView: {
    flex: 1,
  },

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

  headerButton: {
    width: 28,
    alignItems: "flex-start",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#060606",
  },

  scrollContent: {
    padding: 15,
    paddingBottom: 35,
  },

  recordCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7C3AED",
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
  },

  recordIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:
      "rgba(255,255,255,0.20)",
    marginRight: 14,
  },

  recordContent: {
    flex: 1,
  },

  recordTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  recordSubtitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 4,
  },

  recordDescription: {
    color: "#EDE9FE",
    fontSize: 13,
    marginTop: 3,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 5,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },

  editRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  multilineEditRow: {
    alignItems: "flex-start",
  },

  editLabel: {
    width: "35%",
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
    paddingRight: 8,
  },

  editInput: {
    flex: 1,
    minHeight: 44,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    color: "#111827",
    fontSize: 14,
  },

  multilineInput: {
    minHeight: 75,
  },

  updatedDateRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
  },

  updatedDateLabel: {
    width: "35%",
    fontSize: 14,
    fontWeight: "700",
    color: "#374151",
  },

  updatedDateValue: {
    flex: 1,
    fontSize: 14,
    color: "#6B7280",
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 10,
  },

  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#7C3AED",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});