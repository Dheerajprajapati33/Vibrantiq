import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";

import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useCheckSubscriptionMutation } from "../redux/subscription/subscriptionApi";

const PlacementModal = ({ visible, onClose }) => {
  const [hasSubscription, setHasSubscription] = useState(false);

  const [showSubModal, setShowSubModal] = useState(false);

  const [checkSubscription] = useCheckSubscriptionMutation();

  useEffect(() => {
    const checkPlan = async () => {
      try {
        const phone = await AsyncStorage.getItem("userPhone");

        if (phone) {
          const response = await checkSubscription({
            Phone: phone,
          }).unwrap();

          console.log("PLACEMENT SUB RESPONSE =>", response);

          if (response?.Message === "Your Plan Active") {
            setHasSubscription(true);
          } else {
            setHasSubscription(false);
          }
        }
      } catch (error) {
        console.log("PLACEMENT SUB ERROR =>", error);

        setHasSubscription(false);
      }
    };

    if (visible) {
      checkPlan();
    }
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
      {/* Placement Main Modal */}

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={onClose}
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            <Text style={styles.title}>Placement Agency</Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/addPlacementAgency")}
            >
              <Text style={styles.btnText}>Add Placement Agency</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/addMultipleAgencies")}
            >
              <Text style={styles.btnText}>Add Multiple Agencies</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              onPress={() => handlePress("/servicesearch")}
            >
              <Text style={styles.btnText}>Show Agencies</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Subscription Modal */}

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

            <TouchableOpacity onPress={() => setShowSubModal(false)}>
              <Text style={styles.close}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default PlacementModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.5)",

    justifyContent: "center",

    alignItems: "center",
  },

  container: {
    width: "85%",

    backgroundColor: "#FFFFFF",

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

  close: {
    textAlign: "center",

    color: "#EF4444",

    fontSize: 16,

    fontWeight: "700",

    marginTop: 10,
  },

  subContainer: {
    width: "85%",

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    padding: 20,
  },

  subTitle: {
    fontSize: 22,

    fontWeight: "700",

    textAlign: "center",

    color: "#222",
  },

  subText: {
    marginTop: 15,

    textAlign: "center",

    fontSize: 15,

    color: "#555",
  },

  subBtn: {
    marginTop: 20,

    backgroundColor: "#6D28D9",

    paddingVertical: 15,

    borderRadius: 12,
  },

  subBtnText: {
    color: "#FFFFFF",

    textAlign: "center",

    fontWeight: "700",

    fontSize: 16,
  },
});
