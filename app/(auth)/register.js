import { useEffect, useState } from "react";
import {
  ActivityIndicator,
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

import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import OTPVerify from "react-native-otp-verify";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSendOtpMutation } from "../../redux/auth/authApi";
import {
  fetchDistricts,
  fetchStates,
  fetchSubdistricts,
} from "../../utils/lgdApi";

const COUNTRIES = [
  "INDIA",
  "Afghanistan",
  "Australia",
  "Bangladesh",
  "Bhutan",
  "Brazil",
  "Canada",
  "China",
  "France",
  "Germany",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Japan",
  "Kenya",
  "Kuwait",
  "Malaysia",
  "Maldives",
  "Mexico",
  "Myanmar",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Oman",
  "Pakistan",
  "Philippines",
  "Qatar",
  "Russia",
  "Saudi Arabia",
  "Singapore",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Thailand",
  "Turkey",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
];

export default function Register() {
  const [addressOpen, setAddressOpen] = useState(false);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const [country, setCountry] = useState("INDIA");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [appHash, setAppHash] = useState("");

  // LGD Hierarchy State (India only)
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);

  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedDistrictCode, setSelectedDistrictCode] = useState("");

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingDistricts, setLoadingDistricts] = useState(false);
  const [loadingTehsils, setLoadingTehsils] = useState(false);

  const isIndia = country === "INDIA";

  const [sendOtp, { isLoading }] = useSendOtpMutation();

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

  const handleCountryChange = (selectedCountry) => {
    setCountry(selectedCountry);
    setStateName("");
    setCity("");
    setTehsil("");
    setSelectedStateCode("");
    setSelectedDistrictCode("");
    setDistrictsList([]);
    setTehsilsList([]);
  };

  const handleStateChange = async (stateCode) => {
    setSelectedStateCode(stateCode);
    const foundState = statesList.find(
      (s) => String(s.code) === String(stateCode),
    );
    setStateName(foundState ? foundState.name : "");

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
    const foundDistrict = districtsList.find(
      (d) => String(d.code) === String(distCode),
    );
    setCity(foundDistrict ? foundDistrict.name : "");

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

  useEffect(() => {
    const loadAppHash = async () => {
      if (Platform.OS !== "android") {
        return;
      }

      try {
        const hashes = await OTPVerify.getHash();

        console.log("ALL APP HASHES:", hashes);

        const firstHash = Array.isArray(hashes) ? hashes[0] : hashes;

        console.log("APP HASH:", firstHash);

        setAppHash(firstHash || "");
      } catch (error) {
        console.log("GET APP HASH ERROR:", error);
      }
    };

    loadAppHash();
  }, []);

  const handleRegister = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter name");
      return;
    }

    if (!mobile.trim()) {
      Alert.alert("Error", "Please enter mobile number");
      return;
    }

    if (mobile.trim().length !== 10) {
      Alert.alert("Error", "Please enter valid mobile number");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Please enter password");
      return;
    }

    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    const fullAddress = [country, stateName, city, tehsil]
      .map((item) => item.trim())
      .filter(Boolean)
      .join(", ");

    try {
      await sendOtp({
        phone: mobile,
        otp: generatedOtp,
      }).unwrap();

      router.push({
        pathname: "/(auth)/otp",

        params: {
          otp: generatedOtp,
          name,
          phone: mobile,
          password,
          referralCode,
          address: fullAddress,
        },
      });
    } catch (error) {
      console.log(error);

      Alert.alert("Error", "OTP Send Failed");
    }
  };

  // const handleRegister = async () => {
  //   const cleanName = name.trim();
  //   const cleanMobile = mobile.replace(/\D/g, "").trim();

  //   if (!cleanName) {
  //     Alert.alert("Error", "Please enter name");
  //     return;
  //   }

  //   if (!cleanMobile) {
  //     Alert.alert("Error", "Please enter mobile number");
  //     return;
  //   }

  //   if (cleanMobile.length !== 10) {
  //     Alert.alert("Error", "Please enter valid 10 digit mobile number");
  //     return;
  //   }

  //   if (!password.trim()) {
  //     Alert.alert("Error", "Please enter password");
  //     return;
  //   }

  //   if (Platform.OS === "android" && !appHash) {
  //     Alert.alert(
  //       "Please Wait",
  //       "App verification setup ho raha hai. Dobara try karein.",
  //     );
  //     return;
  //   }

  //   const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

  //   const fullAddress = [country, stateName, city, tehsil]
  //     .map((item) => item.trim())
  //     .filter(Boolean)
  //     .join(", ");

  //   try {
  //     console.log("GENERATED OTP:", generatedOtp);
  //     console.log("APP HASH:", appHash);
  //     console.log("OTP PHONE:", cleanMobile);

  //     const response = await sendOtp({
  //       phone: cleanMobile,
  //       otp: generatedOtp,
  //       appHash,
  //     }).unwrap();

  //     console.log("SEND OTP RESPONSE:", response);

  //     router.push({
  //       pathname: "/(auth)/otp",

  //       params: {
  //         otp: generatedOtp,
  //         name: cleanName,
  //         phone: cleanMobile,
  //         password,
  //         referralCode,
  //         address: fullAddress,
  //       },
  //     });
  //   } catch (error) {
  //     console.log("OTP SEND ERROR:", error);

  //     Alert.alert(
  //       "Error",
  //       error?.data?.Message || error?.data?.message || "OTP Send Failed",
  //     );
  //   }
  // };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}

          <View style={styles.header}>
            <Text style={styles.welcome}>Welcome 👋</Text>

            <Text style={styles.title}>Create Account</Text>

            <Text style={styles.hindiTitle}>नया खाता बनाएं</Text>

            <Text style={styles.subtitle}>Register yourself to continue</Text>
          </View>

          {/* Form Card */}

          <View style={styles.card}>
            {/* Name */}

            <Text style={styles.label}>
              नाम / Full Name <Text style={styles.requiredStar}>*</Text>
            </Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter Full Name"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Mobile */}

            <Text style={styles.label}>
              मोबाइल नंबर / Mobile Number{" "}
              <Text style={styles.requiredStar}>*</Text>
            </Text>

            <TextInput
              value={mobile}
              onChangeText={setMobile}
              keyboardType="phone-pad"
              maxLength={10}
              placeholder="Enter Mobile Number"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Password */}

            <Text style={styles.label}>
              पासवर्ड / Password <Text style={styles.requiredStar}>*</Text>
            </Text>

            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter Password"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Referral */}

            <Text style={styles.label}>रेफरल कोड / Referral Code</Text>

            <TextInput
              value={referralCode}
              onChangeText={setReferralCode}
              placeholder="Enter Referral Code"
              placeholderTextColor="#999"
              style={styles.input}
            />

            {/* Address Section */}

            <TouchableOpacity
              style={styles.addressCard}
              onPress={() => setAddressOpen(!addressOpen)}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={styles.addressTitle}>
                  📍 Address Details / पता विवरण
                </Text>

                <Ionicons
                  name={addressOpen ? "chevron-up" : "chevron-down"}
                  size={22}
                  color="#7C3AED"
                />
              </View>
            </TouchableOpacity>

            {addressOpen && (
              <View>
                <Text style={styles.label}>देश / Country</Text>

                <View style={styles.pickerBox}>
                  <Picker
                    selectedValue={country}
                    onValueChange={handleCountryChange}
                  >
                    {COUNTRIES.map((c) => (
                      <Picker.Item key={c} label={c} value={c} />
                    ))}
                  </Picker>
                </View>

                <Text style={styles.label}>राज्य / State</Text>

                {isIndia ? (
                  <View style={styles.pickerBox}>
                    {loadingStates ? (
                      <View style={styles.loadingBox}>
                        <ActivityIndicator size="small" color="#7C3AED" />
                        <Text style={styles.loadingText}>
                          Loading States...
                        </Text>
                      </View>
                    ) : (
                      <Picker
                        selectedValue={selectedStateCode}
                        onValueChange={handleStateChange}
                      >
                        <Picker.Item
                          label="Select State / राज्य चुनें"
                          value=""
                        />
                        {statesList.map((state) => (
                          <Picker.Item
                            key={state.code}
                            label={state.name}
                            value={state.code}
                          />
                        ))}
                      </Picker>
                    )}
                  </View>
                ) : (
                  <TextInput
                    value={stateName}
                    onChangeText={setStateName}
                    placeholder="Enter State"
                    placeholderTextColor="#999"
                    style={styles.input}
                  />
                )}

                <Text style={styles.label}>शहर / City</Text>

                {isIndia ? (
                  <View style={styles.pickerBox}>
                    {loadingDistricts ? (
                      <View style={styles.loadingBox}>
                        <ActivityIndicator size="small" color="#7C3AED" />
                        <Text style={styles.loadingText}>
                          Loading Cities...
                        </Text>
                      </View>
                    ) : (
                      <Picker
                        selectedValue={selectedDistrictCode}
                        enabled={!!selectedStateCode && !loadingDistricts}
                        onValueChange={handleDistrictChange}
                      >
                        <Picker.Item
                          label={
                            selectedStateCode
                              ? "Select City / शहर चुनें"
                              : "First select state / पहले राज्य चुनें"
                          }
                          value=""
                        />
                        {districtsList.map((dist) => (
                          <Picker.Item
                            key={dist.code}
                            label={dist.name}
                            value={dist.code}
                          />
                        ))}
                      </Picker>
                    )}
                  </View>
                ) : (
                  <TextInput
                    value={city}
                    onChangeText={setCity}
                    placeholder="Enter City"
                    placeholderTextColor="#999"
                    style={styles.input}
                  />
                )}

                <Text style={styles.label}>तहसील / Tehsil</Text>

                {isIndia ? (
                  selectedDistrictCode &&
                  !loadingTehsils &&
                  tehsilsList.length === 0 ? (
                    <TextInput
                      value={tehsil}
                      onChangeText={setTehsil}
                      placeholder="Enter Tehsil"
                      placeholderTextColor="#999"
                      style={styles.input}
                    />
                  ) : (
                    <View style={styles.pickerBox}>
                      {loadingTehsils ? (
                        <View style={styles.loadingBox}>
                          <ActivityIndicator size="small" color="#7C3AED" />
                          <Text style={styles.loadingText}>
                            Loading Tehsils...
                          </Text>
                        </View>
                      ) : (
                        <Picker
                          selectedValue={tehsil}
                          enabled={!!selectedDistrictCode && !loadingTehsils}
                          onValueChange={setTehsil}
                        >
                          <Picker.Item
                            label={
                              selectedDistrictCode
                                ? tehsilsList.length > 0
                                  ? "Select Tehsil / तहसील चुनें"
                                  : "No Tehsils Found"
                                : "First select city / पहले शहर चुनें"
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
                  )
                ) : (
                  <TextInput
                    value={tehsil}
                    onChangeText={setTehsil}
                    placeholder="Enter Tehsil"
                    placeholderTextColor="#999"
                    style={styles.input}
                  />
                )}
              </View>
            )}

            {/* Create Account Button */}

            <TouchableOpacity
              onPress={handleRegister}
              style={styles.button}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Sending OTP..." : "Create Account"}
              </Text>
            </TouchableOpacity>

            {/* Login */}

            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.loginText}>
                Already have an account?
                <Text style={styles.loginLink}>
                  {/*  {" "} */}
                  Login
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
  },

  welcome: {
    fontSize: 18,
    color: "#6B7280",
    marginBottom: 5,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#6D28D9",
  },

  hindiTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#8B5CF6",
    marginTop: 4,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 20,

    shadowColor: "#6D28D9",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,

    elevation: 6,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#6D28D9",
    marginTop: 22,
    marginBottom: 10,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 10,
  },

  requiredStar: {
    color: "#EF4444",
    fontWeight: "700",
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

  pickerBox: {
    height: 56,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 10,
    overflow: "hidden",
    justifyContent: "center",
  },

  loadingBox: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginLeft: 10,
    fontSize: 14,
    color: "#6B7280",
  },

  addressCard: {
    marginTop: 20,
    backgroundColor: "#F3E8FF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D8B4FE",
  },

  addressTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6D28D9",
  },

  button: {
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

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  loginText: {
    textAlign: "center",
    marginTop: 22,
    fontSize: 14,
    color: "#6B7280",
  },

  loginLink: {
    color: "#7C3AED",
    fontWeight: "700",
  },
});
