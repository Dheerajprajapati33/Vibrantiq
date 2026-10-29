import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import LabourModal from "../../components/LabourModal";
import LawyerModal from "../../components/LawyerModal";
import MarriageModal from "../../components/MarriageModal";
import MedicalModal from "../../components/MedicalModal";
import PhonebookModal from "../../components/PhonebookModal";
import PlacementModal from "../../components/PlacementModal";
import PropertyModal from "../../components/PropertyModal";

export default function RServices() {
  const [services, setServices] = useState([]);

  const [propertyModal, setPropertyModal] = useState(false);
  const [marriageModal, setMarriageModal] = useState(false);
  const [labourModal, setLabourModal] = useState(false);
  const [placementModal, setPlacementModal] = useState(false);
  const [lawyerModal, setLawyerModal] = useState(false);
  const [phonebookModal, setPhonebookModal] = useState(false);
  const [medicalModal, setMedicalModal] = useState(false);

  const loadRecentServices = async () => {
    try {
      const data = await AsyncStorage.getItem("recentServices");

      if (data) {
        setServices(JSON.parse(data));
      }
    } catch (e) {
      console.log(e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecentServices();
    }, []),
  );

  const openModal = (serviceName) => {
    console.log("CLICKED => ", serviceName);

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
        console.log("NO MATCH => ", serviceName);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => openModal(item.title)}
    >
      <Image source={item.image} style={styles.image} resizeMode="cover" />

      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recent Services</Text>

        <Text style={styles.headerSubtitle}>Your recently viewed services</Text>
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        {services.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Recent Services</Text>

            <Text style={styles.emptyText}>
              Services you open will appear here
            </Text>
          </View>
        ) : (
          <FlatList
            data={services}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        )}
      </SafeAreaView>

      {/* Modals */}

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

  header: {
    backgroundColor: "#7C3AED",
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 10,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },

  listContainer: {
    padding: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 15,
    padding: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,

    elevation: 4,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },

  textContainer: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },
});
