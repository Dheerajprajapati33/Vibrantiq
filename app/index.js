import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StatusBar, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const checkLogin = async () => {
      const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");

      setTimeout(() => {
        if (isLoggedIn === "true") {
          router.replace("/(tabs)/services");
        } else {
          router.replace("/(auth)/login");
        }
      }, 3000);
    };

    checkLogin();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#050505",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <StatusBar backgroundColor="#050505" barStyle="light-content" />

      {/* Logo */}

      <Image
        source={require("../assets/images/vib.jpeg")}
        style={{
          width: 240,
          height: 240,
          resizeMode: "contain",
        }}
      />

      {/* App Name  //npx expo prebuild --clean  */}

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 32,
          fontWeight: "700",
          marginTop: 20,
        }}
      >
        VIBRANTIQ
      </Text>

      <Text
        style={{
          color: "rgba(255,255,255,0.8)",
          fontSize: 14,
          marginTop: 8,
        }}
      >
        Connect • Collaborate • Grow
      </Text>
    </View>
  );
}
