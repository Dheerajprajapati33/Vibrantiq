import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const AddCase = () => {
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [storageLoading, setStorageLoading] = useState(true);

  useEffect(() => {
    requestLocationPermission();
    loadUserData();
  }, []);

  const requestLocationPermission = async () => {
    if (Platform.OS === "android") {
      try {
        await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        ]);
      } catch (err) {
        console.log("LOCATION PERMISSION ERROR:", err);
      }
    }
  };

  const loadUserData = async () => {
    try {
      const phone = await AsyncStorage.getItem("userPhone");

      console.log("ADD CASE SCREEN OPENED");
      console.log("USER PHONE FROM STORAGE:", phone);

      const baseUrl =
        "https://vibrant.anklegaming.biz/court-connect/add-case";

      const finalUrl =
        `${baseUrl}?phone=${encodeURIComponent(phone || "")}`;

      console.log("FINAL ADD CASE FORM URL:", finalUrl);

      setWebsiteUrl(finalUrl);
    } catch (error) {
      console.log("GET ADD CASE USER DATA ERROR:", error);

      const fallbackUrl =
        "https://vibrant.anklegaming.biz/court-connect/add-case";

      setWebsiteUrl(fallbackUrl);
    } finally {
      setStorageLoading(false);
    }
  };

  if (storageLoading || !websiteUrl) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loader}>
          <ActivityIndicator
            size="large"
            color="#7C3AED"
          />

          <Text style={styles.loadingText}>
            Loading user details...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={{
          uri: websiteUrl,
        }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        geolocationEnabled={true}
        startInLoadingState={true}
        onLoadStart={() => {
          console.log(
            "ADD CASE WEBVIEW LOAD START:",
            websiteUrl,
          );
        }}
        onLoadEnd={() => {
          console.log(
            "ADD CASE WEBVIEW LOAD COMPLETE:",
            websiteUrl,
          );
        }}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;

          console.log(
            "ADD CASE WEBVIEW LOAD ERROR:",
            nativeEvent,
          );
        }}
        renderLoading={() => (
          <View style={styles.loader}>
            <ActivityIndicator
              size="large"
              color="#7C3AED"
            />

            <Text style={styles.loadingText}>
              Loading Case Page...
            </Text>
          </View>
        )}
        renderError={() => (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              Page load nahi ho paaya. Please internet
              connection check karein.
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default AddCase;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  webview: {
    flex: 1,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#7C3AED",
  },

  errorBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
  },

  errorText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
    fontWeight: "600",
  },
});