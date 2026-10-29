import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useShowAllDealerMutation } from "../redux/marriage/marriageApi";

export default function ShowAllDealerModal({
  visible,
  onClose,
  onSelectDealer,
}) {
  const [dealers, setDealers] = useState([]);
  const [showDealer, { isLoading }] = useShowAllDealerMutation();

  useEffect(() => {
    const fetchDealers = async () => {
      try {
        const response = await showDealer({
          token: "MULTIDKALKAKLJKJA",
        }).unwrap();
        setDealers(response);
      } catch (e) {
        console.log("SHOW DEALER ERROR =>", e);
      }
    };
    if (visible) fetchDealers();
  }, [visible]);

  const handleSelect = (dealer) => {
    onSelectDealer(dealer.Id);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          {/* Top Row */}
          <View style={styles.topRow}>
            <Text style={styles.modalTitle}>Select Dealer</Text>
            <TouchableOpacity onPress={() => router.push("/adddalal")}>
              <Ionicons name="add-circle" size={28} color="#7C3AED" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color="#EF4444" />
            </TouchableOpacity>
          </View>

          {/* Dealer List */}
          <FlatList
            data={dealers}
            keyExtractor={(item) =>
              item.Id?.toString() || Math.random().toString()
            }
            style={{ marginTop: 10 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => handleSelect(item)}
              >
                <Text style={styles.dealerName}>
                  Name: {item.GroupAdminName || "-"}
                </Text>
                <Text style={styles.samatiName}>
                  Samati: {item.SamatiName || "-"}
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
              <View style={{ alignItems: "center", marginTop: 20 }}>
                <Text style={{ color: "#777" }}>No dealers found</Text>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "90%",
    maxHeight: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6D28D9",
  },
  card: {
    backgroundColor: "#F3E8FF",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    elevation: 3,
  },
  dealerName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  samatiName: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
});
