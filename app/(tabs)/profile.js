import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Diary() {
  const menuItems = [
    {
      icon: <Ionicons name="business-outline" size={20} color="#222" />,
      title: "Property Detail",
      route: "/property",
    },
    {
      icon: <Ionicons name="heart-outline" size={20} color="#222" />,
      title: "Marriage Detail",
      route: "/marriage",
    },
    {
      icon: <Ionicons name="construct-outline" size={20} color="#222" />,
      title: "Service Detail",
      route: "/service",
    },
    {
      icon: <Ionicons name="briefcase-outline" size={20} color="#222" />,
      title: "Job Detail",
      route: "/job",
    },
    {
      icon: <Ionicons name="scale-outline" size={20} color="#222" />,
      title: "Advocate Detail",
      route: "/court",
    },
    {
      icon: <Ionicons name="document-text-outline" size={20} color="#222" />,
      title: "Case Detail",
      route: "/courtCase",
    },
    {
      icon: <Ionicons name="call-outline" size={20} color="#222" />,
      title: "Contact Detail",
      route: "/contact",
    },
    {
      icon: <Ionicons name="medkit-outline" size={20} color="#222" />,
      title: "Medical Detail",
      route: "/medical",
    },
    {
      icon: <Ionicons name="people-outline" size={20} color="#222" />,
      title: "GroupAdmin",
      route: "/groupadmin",
    },
    {
      icon: <MaterialIcons name="privacy-tip" size={20} color="#222" />,
      title: "Privacy Policy",
      route: "/privacypolicy",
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
          <Text style={styles.headerTitle}>Diary</Text>
        </View>

        {/* Diary Detail Cards */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuCard}
              onPress={() => router.push(item.route)}
            >
              <View style={styles.leftSection}>
                {item.icon}
                <Text style={styles.menuText}>{item.title}</Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#555" />
            </TouchableOpacity>
          ))}
        </View>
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

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginLeft: 5,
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

  cameraButton: {
    position: "absolute",
    right: 0,
    bottom: 5,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#fff",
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

  mycode: {
    fontSize: 20,
    color: "#232222",
    marginTop: 4,
  },

  menuContainer: {
    marginTop: 20,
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
