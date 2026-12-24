import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShowUserMutation } from "../../redux/auth/authApi";

export default function ProfileMenu() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [MyCode, setMyCode] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [showUser] = useShowUserMutation();

  const loadProfile = async () => {
    try {
      const phone = await AsyncStorage.getItem("userPhone");
      if (!phone) return;

      setMobile(phone);

      const response = await showUser({
        Phone: phone,
      }).unwrap();

      const parsedData =
        typeof response === "string" ? JSON.parse(response) : response;

      const data = parsedData?.[0];

      setName(data?.Name || "");
      setMyCode(data?.MyCode || "");

      if (data?.Img && data.Img !== "null") {
        setProfileImage(`https://multimedia.anklegaming.biz/image/${data.Img}`);
      } else {
        setProfileImage("");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, []),
  );

  const menuItems = [
    {
      icon: <Ionicons name="person-outline" size={20} color="#222" />,
      title: "Edit Profile",
      route: "/editprofile",
    },
    {
      icon: <Ionicons name="person-add-outline" size={20} color="#222" />,
      title: "Invite Friends",
      route: "/invitefriends",
    },
    {
      icon: <Ionicons name="chatbox-ellipses-outline" size={20} color="#222" />,
      title: "Feedback",
      route: "/helpcenter",
    },
    {
      icon: (
        <Ionicons name="information-circle-outline" size={20} color="#222" />
      ),
      title: "About Us",
      route: "/aboutus",
    },
    {
      icon: <Ionicons name="document-text-outline" size={20} color="#222" />,
      title: "Terms & Conditions",
      route: "/term",
    },
    {
      icon: <MaterialIcons name="privacy-tip" size={20} color="#222" />,
      title: "Privacy Policy",
      route: "/privacypolicy",
    },
    {
      icon: <Ionicons name="alert-circle-outline" size={20} color="#222" />,
      title: "Disclaimer",
      route: "/disclaimer",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="#111" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.imageWrapper}>
            <Image
              source={
                profileImage
                  ? { uri: profileImage }
                  : require("../../assets/images/logo.png")
              }
              style={styles.profileImage}
            />
          </View>

          <Text style={styles.name}>{name || "User"}</Text>
          <Text style={styles.email}>{mobile}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuCard}
              onPress={() => {
                if (item.route === "/invitefriends") {
                  router.push({
                    pathname: "/invitefriends",
                    params: {
                      referralCode: MyCode,
                    },
                  });
                } else {
                  router.push(item.route);
                }
              }}
            >
              <View style={styles.leftSection}>
                {item.icon}
                <Text style={styles.menuText}>{item.title}</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#555" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={async () => {
            await AsyncStorage.removeItem("isLoggedIn");
            await AsyncStorage.removeItem("userPhone");
            await AsyncStorage.removeItem("profileImage");
            router.replace("/(auth)/login");
          }}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 10,
  },

  backButton: {
    padding: 4,
    marginRight: 8,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },

  profileSection: {
    alignItems: "center",
    marginTop: 25,
  },

  imageWrapper: {
    position: "relative",
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  name: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 15,
    color: "#111",
  },

  email: {
    fontSize: 15,
    color: "#888",
    marginTop: 4,
  },

  menuContainer: {
    marginTop: 35,
    paddingHorizontal: 15,
  },

  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    marginLeft: 15,
    fontSize: 16,
    color: "#222",
    fontWeight: "500",
  },

  logoutButton: {
    marginHorizontal: 15,
    marginTop: 15,
    backgroundColor: "#EF4444",
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
