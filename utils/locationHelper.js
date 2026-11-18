import * as Location from "expo-location";
import { Alert } from "react-native";

export const getCurrentLocationData = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission Denied / अनुमति अस्वीकृत",
        "Please grant location permission to fetch your current location. / कृपया वर्तमान स्थान प्राप्त करने के लिए लोकेशन की अनुमति दें।"
      );
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const latitude = location.coords.latitude;
    const longitude = location.coords.longitude;
    const mapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;

    return {
      latitude,
      longitude,
      mapsUrl,
    };
  } catch (error) {
    console.error("GET CURRENT LOCATION ERROR:", error);
    Alert.alert(
      "Location Error / स्थान त्रुटि",
      "Unable to fetch current location. Please ensure GPS is turned on. / वर्तमान स्थान प्राप्त करने में असमर्थ। कृपया जांचें कि GPS चालू है।"
    );
    return null;
  }
};
