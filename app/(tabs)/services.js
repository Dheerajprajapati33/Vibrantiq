import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShowUserMutation } from "../../redux/auth/authApi";

import LabourModal from "../../components/LabourModal";
import LawyerModal from "../../components/LawyerModal";
import MarriageModal from "../../components/MarriageModal";
import MedicalModal from "../../components/MedicalModal";
import PhonebookModal from "../../components/PhonebookModal";
import PlacementModal from "../../components/PlacementModal";
import PropertyModal from "../../components/PropertyModal";

const services = [
  {
    id: "1",
    title: "Property Connect",
    image: require("../../assets/images/property.png"),
    imageScale: 0.7,
  },
  {
    id: "2",
    title: "Wedding Connect",
    image: require("../../assets/images/wedding.png"),
    imageScale: 0.6,
  },
  {
    id: "3",
    title: "Services Connect",
    image: require("../../assets/images/sc.png"),
    imageScale: 0.5,
  },
  {
    id: "4",
    title: "Job Connect",
    image: require("../../assets/images/jc.png"),
    imageScale: 0.5,
  },
  {
    id: "5",
    title: "Court Connect",
    image: require("../../assets/images/cc.jpeg"),
    imageScale: 0.5,
  },
  {
    id: "6",
    title: "Contact Connect",
    image: require("../../assets/images/contact.png"),
    imageScale: 0.6,
  },
  {
    id: "7",
    title: "Medical Connect",
    image: require("../../assets/images/mc.png"),
    imageScale: 0.5,
  },
];
export default function Services() {
  const { width } = useWindowDimensions();

  const [propertyModal, setPropertyModal] = useState(false);
  const [marriageModal, setMarriageModal] = useState(false);
  const [labourModal, setLabourModal] = useState(false);
  const [placementModal, setPlacementModal] = useState(false);
  const [lawyerModal, setLawyerModal] = useState(false);
  const [phonebookModal, setPhonebookModal] = useState(false);
  const [medicalModal, setMedicalModal] = useState(false);
  const [userName, setUserName] = useState("");
  const [profileImage, setProfileImage] = useState("");

  const [showUser] = useShowUserMutation();

  const loadUserHeader = async () => {
    try {
      const phone = await AsyncStorage.getItem("userPhone");
      if (!phone) return;

      const response = await showUser({ Phone: phone }).unwrap();
      const parsedData =
        typeof response === "string" ? JSON.parse(response) : response;
      const data = parsedData?.[0];

      setUserName(data?.Name || "");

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
      loadUserHeader();
    }, []),
  );

  // Responsive columns
  const numColumns = width >= 1150 ? 4 : width >= 700 ? 3 : 2;

  // Web/Desktop par content maximum 1180 width ka rahega
  const layoutWidth = Math.min(width, 1180);

  const sidePadding = width >= 700 ? 24 : 14;
  const cardGap = width >= 700 ? 18 : 12;

  const cardWidth =
    (layoutWidth - sidePadding * 2 - cardGap * (numColumns - 1)) / numColumns;

  const cardHeight = Math.min(Math.max(cardWidth * 1.08, 155), 245);

  const saveRecentService = async (service) => {
    try {
      const oldData = await AsyncStorage.getItem("recentServices");

      let recent = oldData ? JSON.parse(oldData) : [];

      recent = recent.filter((item) => item.id !== service.id);

      recent.unshift(service);

      await AsyncStorage.setItem("recentServices", JSON.stringify(recent));
    } catch (error) {
      console.log("RECENT SERVICE ERROR =>", error);
    }
  };

  const openModal = (serviceName) => {
    switch (serviceName) {
      case "Property Connect":
        setPropertyModal(true);
        break;

      case "Wedding Connect":
        setMarriageModal(true);
        break;

      case "Services Connect":
        setLabourModal(true);
        break;

      case "Job Connect":
        setPlacementModal(true);
        break;

      case "Court Connect":
        setLawyerModal(true);
        break;

      case "Contact Connect":
        setPhonebookModal(true);
        break;

      case "Medical Connect":
        setMedicalModal(true);
        break;

      default:
        console.log("No modal found for:", serviceName);
    }
  };

  const renderItem = ({ item, index }) => {
    const isLastColumn = (index + 1) % numColumns === 0;

    return (
      <TouchableOpacity
        style={[
          styles.card,
          {
            width: cardWidth,
            height: cardHeight,
            marginRight: isLastColumn ? 0 : cardGap,
            marginBottom: cardGap,
          },
        ]}
        activeOpacity={0.88}
        onPress={() => {
          saveRecentService(item);
          openModal(item.title);
        }}
      >
        <ImageBackground
          source={item.image}
          resizeMode="cover"
          style={styles.cardImage}
          imageStyle={[
            styles.cardImageRadius,
            {
              transform: [{ scale: item.imageScale || 1 }],
            },
          ]}
        >
          <View style={styles.overlay}>
            <Text
              style={[
                styles.cardText,
                {
                  fontSize: width >= 700 ? 17 : 15,
                },
              ]}
              numberOfLines={2}
            >
              {item.title}
            </Text>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          {
            paddingTop: Platform.OS === "web" ? 28 : 58,
            paddingHorizontal: sidePadding,
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push("/profilemenu")}
          style={styles.profileHeaderButton}
        >
          <View style={styles.profileHeaderLeft}>
            <View style={styles.profileAvatarBadge}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.profileAvatarImage}
                />
              ) : (
                <Ionicons name="person" size={24} color="#7C3AED" />
              )}
            </View>
            <View>
              <Text
                style={[
                  styles.headerTitle,
                  {
                    fontSize: width >= 700 ? 30 : 24,
                  },
                ]}
                numberOfLines={1}
              >
                {userName || "Profile"}
              </Text>
              <Text style={styles.headerSubtitle}>
                Account, settings & support
              </Text>
            </View>
          </View>

          <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.listWrapper}>
          <FlatList
            key={`services-grid-${numColumns}`}
            data={services}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={numColumns}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.listContainer,
              {
                paddingHorizontal: sidePadding,
              },
            ]}
          />
        </View>
      </SafeAreaView>

      <PropertyModal
        visible={propertyModal}
        onClose={() => setPropertyModal(false)}
      />

      <MarriageModal
        visible={marriageModal}
        onClose={() => setMarriageModal(false)}
      />

      <LabourModal
        visible={labourModal}
        onClose={() => setLabourModal(false)}
      />

      <PlacementModal
        visible={placementModal}
        onClose={() => setPlacementModal(false)}
      />

      <LawyerModal
        visible={lawyerModal}
        onClose={() => setLawyerModal(false)}
      />

      <PhonebookModal
        visible={phonebookModal}
        onClose={() => setPhonebookModal(false)}
      />

      <MedicalModal
        visible={medicalModal}
        onClose={() => setMedicalModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  safeArea: {
    flex: 1,
  },

  header: {
    backgroundColor: "#7C3AED",
    paddingBottom: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 8,
  },

  profileHeaderButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profileHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileAvatarBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    overflow: "hidden",
  },

  profileAvatarImage: {
    width: "100%",
    height: "100%",
  },

  headerTitle: {
    fontWeight: "800",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.82)",
    marginTop: 2,
  },

  listWrapper: {
    flex: 1,
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
  },

  listContainer: {
    paddingTop: 16,
    paddingBottom: 35,
  },

  row: {
    justifyContent: "flex-start",
  },

  card: {
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    shadowColor: "#4C1D95",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 7,
  },

  cardImage: {
    flex: 1,
    justifyContent: "flex-end",
  },

  cardImageRadius: {
    width: "100%",
    height: "100%",
    borderRadius: 22,
    resizeMode: "cover",
  },

  overlay: {
    backgroundColor: "rgba(67, 30, 130, 0.66)",
    paddingVertical: 12,
    paddingHorizontal: 8,
    minHeight: 55,
    justifyContent: "center",
  },

  cardText: {
    color: "#FFFFFF",
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 21,
  },
});
