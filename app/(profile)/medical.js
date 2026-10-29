import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  useLazyShowMedicalQuery,
} from "../../redux/medical/medicalApi";

export default function Medical() {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [
    showMedical,
    {
      isFetching,
    },
  ] = useLazyShowMedicalQuery();

  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  const fetchMedicalRecords = async () => {
    try {
      setIsLoading(true);

      const phone =
        await AsyncStorage.getItem("userPhone");

      console.log("USER PHONE =>", phone);

      if (!phone) {
        setMedicalRecords([]);
        return;
      }

      const response = await showMedical(phone).unwrap();

      console.log(
        "SHOW MEDICAL RESPONSE =>",
        response
      );

      if (Array.isArray(response)) {
        setMedicalRecords(response);
      } else {
        setMedicalRecords([]);
      }
    } catch (error) {
      console.log(
        "SHOW MEDICAL ERROR =>",
        error
      );

      setMedicalRecords([]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderMedicalRecord = ({ item }) => {
    const fullAddress = [
      item.LocalAddress01,
      item.LocalAddress02,
      item.LocalAddress03,
      item.LocalAddress04,
      item.LocalAddress05,
    ]
      .filter(Boolean)
      .join(", ");

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/MedicalDetail",
            params: {
              medical: JSON.stringify(item),
            },
          })
        }
      >
        <View style={styles.cardTopRow}>
          <Text style={styles.medicalId}>
            Medical Record #{item.id || "-"}
          </Text>

          <Ionicons
            name="chevron-forward"
            size={22}
            color="#7C3AED"
          />
        </View>

        <Text style={styles.medicalText}>
          🩺 Doctor: {item.DoctorName || "Not available"}
        </Text>

        <Text style={styles.medicalText}>
          🏥 Specialist: {item.Specialist || "Not available"}
        </Text>

        <Text style={styles.medicalText}>
          📍 Location: {item.StateName || "-"},{" "}
          {item.DistrictName || "-"}
        </Text>

        <Text style={styles.medicalText}>
          🏠 Address: {fullAddress || "Not available"}
        </Text>

        <Text style={styles.medicalText}>
          📞 Contact:{" "}
          {item.ReceptionContactNumber ||
            item.Phone ||
            "Not available"}
        </Text>

        <View style={styles.viewDetailsContainer}>
          <Text style={styles.viewDetailsText}>
            View complete details
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={28}
            color="#040404"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          My Medical Records
        </Text>

        <TouchableOpacity
          onPress={fetchMedicalRecords}
          style={styles.refreshButton}
        >
          <Ionicons
            name="refresh"
            size={23}
            color="#7C3AED"
          />
        </TouchableOpacity>
      </View>

      {isLoading || isFetching ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator
            size="large"
            color="#7C3AED"
          />

          <Text style={styles.loadingText}>
            Loading medical records...
          </Text>
        </View>
      ) : (
        <FlatList
          data={medicalRecords}
          renderItem={renderMedicalRecord}
          keyExtractor={(item, index) =>
            item.id
              ? item.id.toString()
              : index.toString()
          }
          contentContainerStyle={[
            styles.listContent,
            medicalRecords.length === 0 &&
              styles.emptyListContent,
          ]}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Ionicons
                name="medkit-outline"
                size={65}
                color="#B8A4E8"
              />

              <Text style={styles.emptyTitle}>
                No medical records found
              </Text>

              <Text style={styles.emptySubtitle}>
                Aapke mobile number se koi medical
                record nahi mila.
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "transparent",
  },

  backButton: {
    width: 40,
    alignItems: "flex-start",
    justifyContent: "center",
    marginTop: 10,
  },

  refreshButton: {
    width: 40,
    alignItems: "flex-end",
    justifyContent: "center",
    marginTop: 10,
  },

  headerTitle: {
    color: "#040404",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 10,
  },

  listContent: {
    padding: 15,
    paddingBottom: 30,
  },

  emptyListContent: {
    flexGrow: 1,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    marginBottom: 15,
    borderRadius: 20,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,

    elevation: 6,
  },

  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  medicalId: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#7C3AED",
  },

  medicalText: {
    fontSize: 14,
    color: "#444444",
    marginBottom: 7,
    lineHeight: 20,
  },

  viewDetailsContainer: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEE8FF",
  },

  viewDetailsText: {
    color: "#7C3AED",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "right",
  },

  loaderContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    color: "#777777",
    fontSize: 14,
    marginTop: 12,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333333",
    marginTop: 15,
  },

  emptySubtitle: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
});