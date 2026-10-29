import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useCheckSubscriptionMutation } from "../redux/subscription/subscriptionApi";

export default function MarriageModal({ visible, onClose }) {
  const [phone, setPhone] = useState("");
  const [hasSubscription, setHasSubscription] = useState(false);
  const [showSubModal, setShowSubModal] = useState(false);

  const [checkSubscription, { isLoading }] = useCheckSubscriptionMutation();

  useEffect(() => {
    const loadPhoneAndCheck = async () => {
      try {
        const storedPhone = await AsyncStorage.getItem("userPhone");
        if (storedPhone) {
          setPhone(storedPhone);

          const response = await checkSubscription({
            Phone: storedPhone,
          }).unwrap();
          console.log("SUBSCRIPTION RESPONSE =>", response);

          if (response?.Message === "Your Plan Active") {
            setHasSubscription(true);
          } else {
            setHasSubscription(false);
          }
        }
      } catch (e) {
        console.log("Subscription Check Error:", e);
        setHasSubscription(false);
      }
    };

    if (visible) loadPhoneAndCheck();
  }, [visible]);

  const handlePress = (route) => {
    if (hasSubscription) {
      router.push(route);
    } else {
      setShowSubModal(true);
    }
  };

  return (
    <>
      {/* Main Marriage Modal */}
      <Modal visible={visible} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.container}>
            <Text style={styles.title}>Marriage Services</Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/addmarriage")}
            >
              <Text style={styles.btnText}>Add Marriage Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/adddalal")}
            >
              <Text style={styles.btnText}>Add New Group Wedding</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/ShowAllMarriage")}
            >
              <Text style={styles.btnText}>Show Marriage Profiles</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Premium Subscription Modal */}
      <Modal visible={showSubModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.subContainer}>
            <Text style={styles.subTitle}>Subscription Required</Text>

            <Text style={styles.subText}>
              You need an active subscription to access this service.
            </Text>

            <TouchableOpacity
              style={styles.subBtn}
              onPress={() => {
                setShowSubModal(false);
                router.push("/subscription");
              }}
            >
              <Text style={styles.subBtnText}>Go to Subscription</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowSubModal(false)}
              style={{ marginTop: 10 }}
            >
              <Text style={styles.close}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#222",
  },

  btn: {
    backgroundColor: "#6D28D9",
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  btnText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },

  subContainer: {
    width: "85%",
    backgroundColor: "#F3E8FF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },

  subTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6D28D9",
    marginBottom: 10,
  },

  subText: {
    fontSize: 14,
    color: "#374151",
    textAlign: "center",
    marginBottom: 20,
  },

  subBtn: {
    backgroundColor: "#6D28D9",
    padding: 12,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },

  subBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  close: {
    textAlign: "center",
    color: "red",
    marginTop: 10,
    fontWeight: "700",
  },
});
