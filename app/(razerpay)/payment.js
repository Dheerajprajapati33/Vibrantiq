import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { payment } from "../../utils/razorpayPayment";

export default function PaymentScreen() {
  const params = useLocalSearchParams();

  const paymentStartedRef = useRef(false);

  const [loading, setLoading] = useState(false);

  const planId = Array.isArray(params.planId)
    ? params.planId[0]
    : params.planId;

  const subscriptionName = Array.isArray(params.SubscriptionName)
    ? params.SubscriptionName[0]
    : params.SubscriptionName;

  const planTitle = Array.isArray(params.planTitle)
    ? params.planTitle[0]
    : params.planTitle;

  const amountParam = Array.isArray(params.amount)
    ? params.amount[0]
    : params.amount;

  const durationDays = Array.isArray(params.durationDays)
    ? params.durationDays[0]
    : params.durationDays;

  const amount = Number(amountParam);

  const openPaymentGateway = async () => {
    if (loading) {
      return;
    }

    if (!subscriptionName || !amount || amount <= 0) {
      Alert.alert("Invalid Plan", "Subscription plan information is missing.", [
        {
          text: "Go Back",
          onPress: () => router.back(),
        },
      ]);

      return;
    }

    try {
      setLoading(true);

      const result = await payment({
        amount,
        name: "Vibrantiq",
        description: planTitle || `${subscriptionName} Subscription`,
      });

      if (!result.success) {
        const errorMessage =
          result.error?.description ||
          result.error?.message ||
          "Payment could not be completed.";

        Alert.alert("Payment Failed", errorMessage);

        return;
      }

      console.log("PAYMENT RESPONSE:", result.data);

      Alert.alert(
        "Payment Successful",
        `${subscriptionName} payment completed successfully.`,
        [
          {
            text: "Continue",
            onPress: () => {
              router.replace({
                pathname: "/Subscribe",
                params: {
                  planId: planId || "",
                  SubscriptionName: subscriptionName,
                  amount: String(amount),
                  durationDays: durationDays || "",
                  paymentId: result.data?.razorpay_payment_id || "",
                  subscriptionStatus: "active",
                },
              });
            },
          },
        ],
      );
    } catch (error) {
      console.log("PAYMENT SCREEN ERROR:", error);

      Alert.alert(
        "Payment Error",
        error?.message || "Something went wrong while opening payment.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paymentStartedRef.current) {
      return;
    }

    paymentStartedRef.current = true;

    const timer = setTimeout(() => {
      openPaymentGateway();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.heading}>Complete Your Payment</Text>

          <Text style={styles.planName}>
            {planTitle || subscriptionName || "Subscription"}
          </Text>

          <Text style={styles.amount}>₹{amount || 0}</Text>

          {durationDays ? (
            <Text style={styles.duration}>
              Plan validity: {durationDays}{" "}
              {Number(durationDays) === 1 ? "day" : "days"}
            </Text>
          ) : null}

          <Text style={styles.description}>
            Razorpay payment gateway will open automatically.
          </Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#7C3AED" />

              <Text style={styles.loadingText}>Opening secure payment...</Text>
            </View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.payButton}
              onPress={openPaymentGateway}
            >
              <Text style={styles.payButtonText}>Pay ₹{amount || 0}</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            disabled={loading}
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>Cancel and Go Back</Text>
          </TouchableOpacity>

          <Text style={styles.secureText}>
            Secure payment powered by Razorpay
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    elevation: 7,
    shadowColor: "#7C3AED",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: "#6D28D9",
    textAlign: "center",
  },
  planName: {
    marginTop: 18,
    fontSize: 19,
    fontWeight: "700",
    color: "#333333",
    textAlign: "center",
  },
  amount: {
    marginTop: 10,
    fontSize: 38,
    fontWeight: "800",
    color: "#16A34A",
  },
  duration: {
    marginTop: 5,
    color: "#555555",
    fontSize: 14,
  },
  description: {
    marginTop: 14,
    color: "#666666",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
  },
  loadingContainer: {
    marginTop: 28,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    color: "#6D28D9",
    fontSize: 15,
    fontWeight: "600",
  },
  payButton: {
    width: "100%",
    backgroundColor: "#7C3AED",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 28,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  cancelButton: {
    marginTop: 15,
    paddingVertical: 10,
  },
  cancelButtonText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "600",
  },
  secureText: {
    marginTop: 18,
    color: "#777777",
    fontSize: 12,
  },
});
