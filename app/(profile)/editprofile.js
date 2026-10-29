import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { useEffect, useState } from "react";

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

import {
  useShowUserMutation,
  useUpdateProfileMutation,
} from "../../redux/auth/authApi";

export default function EditProfile() {
  const [name, setName] = useState("");

  const [mobile, setMobile] = useState("");

  const [country, setCountry] = useState("");

  const [stateName, setStateName] = useState("");

  const [city, setCity] = useState("");

  const [tehsil, setTehsil] = useState("");

  const [profileImage, setProfileImage] = useState(null);

  const [imageBase64, setImageBase64] = useState("");

  const [showUser] = useShowUserMutation();

  const [updateProfile, { isLoading }] = useUpdateProfileMutation();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const phone = await AsyncStorage.getItem("userPhone");

      if (!phone) return;

      setMobile(phone);

      const response = await showUser({
        Phone: phone,
      }).unwrap();

      //console.log("PROFILE =>", response);
      console.log("TYPE =>", typeof response);

      const parsedData =
        typeof response === "string" ? JSON.parse(response) : response;

      console.log("PARSED DATA =>", parsedData);

      const data = parsedData[0];

      setName(data?.Name || "");

      const addressParts = (data?.Address || "").split(",");

      setCountry(addressParts[0]?.trim() || "");

      setStateName(addressParts[1]?.trim() || "");

      setCity(addressParts[2]?.trim() || "");

      setTehsil(addressParts[3]?.trim() || "");

      if (data?.Img) {
        if (data.Img.startsWith("http")) {
          setProfileImage(data.Img);
        } else {
          setProfileImage(
            `https://multimedia.anklegaming.biz/image/${data.Img}`,
          );
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission Required");

      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);

      setImageBase64(result.assets[0].base64);

      console.log("BASE64 LENGTH =>", result.assets[0].base64?.length);
    }
  };

  const handleUpdate = async () => {
    try {
      const fullAddress = `${country}, ${stateName}, ${city}, ${tehsil}`;

      console.log("IMAGE LENGTH =>", imageBase64?.length);

      const response = await updateProfile({
        Name: name,

        Phone: mobile,

        Img: imageBase64 || "",

        Address: fullAddress,
      }).unwrap();

      console.log("UPDATE RESPONSE =>", response);

      Alert.alert("Success", "Profile Updated Successfully");

      loadProfile();
    } catch (error) {
      console.log("UPDATE ERROR =>", error);

      Alert.alert("Error", "Update Failed");
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Profile</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Profile Image */}

            <View style={styles.imageSection}>
              <Image
                source={
                  profileImage
                    ? {
                        uri: profileImage,
                      }
                    : require("../../assets/images/medical.png")
                }
                style={styles.profileImage}
              />

              <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
                <Ionicons name="camera" size={18} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Form */}

            <View style={styles.formCard}>
              <Text style={styles.label}>Full Name</Text>

              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.input}
                placeholder="Enter Name"
              />

              <Text style={styles.label}>Mobile Number</Text>

              <TextInput
                value={mobile}
                editable={false}
                style={[
                  styles.input,
                  {
                    backgroundColor: "#F3E8FF",
                    color: "#6D28D9",
                  },
                ]}
              />

              {/*
               */}

              <Text style={styles.label}>Country</Text>

              <TextInput
                value={country}
                onChangeText={setCountry}
                style={styles.input}
                placeholder="Enter Country"
              />

              <Text style={styles.label}>State</Text>

              <TextInput
                value={stateName}
                onChangeText={setStateName}
                style={styles.input}
                placeholder="Enter State"
              />

              <Text style={styles.label}>City</Text>

              <TextInput
                value={city}
                onChangeText={setCity}
                style={styles.input}
                placeholder="Enter City"
              />

              <Text style={styles.label}>Tehsil</Text>

              <TextInput
                value={tehsil}
                onChangeText={setTehsil}
                style={styles.input}
                placeholder="Enter Tehsil"
              />

              <TouchableOpacity
                style={styles.updateButton}
                onPress={handleUpdate}
                disabled={isLoading}
              >
                <Text style={styles.updateText}>
                  {isLoading ? "Updating..." : "Update Profile"}
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContent: {
    paddingBottom: 40,
  },

  header: {
    backgroundColor: "#7C3AED",

    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,

    flexDirection: "row",
    alignItems: "center",

    elevation: 8,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginLeft: 10,
  },
  imageSection: {
    alignItems: "center",
    marginTop: 30,
  },

  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,

    borderWidth: 4,
    borderColor: "#7C3AED",

    backgroundColor: "#FFFFFF",
  },

  cameraButton: {
    position: "absolute",
    bottom: 5,
    right: "34%",

    backgroundColor: "#7C3AED",

    width: 40,
    height: 40,

    borderRadius: 20,

    justifyContent: "center",
    alignItems: "center",
  },
  formCard: {
    backgroundColor: "#FFFFFF",

    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 20,

    padding: 20,

    borderRadius: 24,

    shadowColor: "#6D28D9",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",

    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    height: 56,

    backgroundColor: "#F9FAFB",

    borderRadius: 14,

    paddingHorizontal: 16,

    fontSize: 15,

    borderWidth: 1,
    borderColor: "#E5E7EB",

    marginBottom: 10,
  },
  updateButton: {
    backgroundColor: "#7C3AED",

    height: 58,

    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 25,

    shadowColor: "#7C3AED",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.25,
    shadowRadius: 8,

    elevation: 8,
  },

  updateText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
