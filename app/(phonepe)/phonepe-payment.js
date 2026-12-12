import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import {
  PHONEPE_REDIRECT_URL,
  checkPhonePeOrderStatus,
  createPhonePeOrder,
} from "../../utils/phonepePayment";

const getParam = (value) => (Array.isArray(value) ? value[0] : value || "");

export default function PhonePePaymentScreen() {
  const params = useLocalSearchParams();

  const planId = getParam(params.planId);
  const subscriptionName = getParam(params.SubscriptionName);
  const planTitle = getParam(params.planTitle);
  const amountParam = getParam(params.amount);
  const durationDays = getParam(params.durationDays);
  const phone = getParam(params.phone);

  const amount = Number(amountParam);

  const startedRef = useRef(false);
  const verifyingRef = useRef(false);

  const [status, setStatus] = useState("creating"); // creating | checkout | verifying | pending | failed | error
  const [checkoutUrl, setCheckoutUrl] = useState("");
  const [merchantOrderId, setMerchantOrderId] = useState("");
  const [message, setMessage] = useState("Initializing PhonePe payment...");

  const verifyPayment = useCallback(
    async (orderIdToCheck) => {
      const targetOrderId = orderIdToCheck || merchantOrderId;

      if (!targetOrderId || verifyingRef.current) {
        return;
      }

      try {
        verifyingRef.current = true;
        setStatus("verifying");
        setMessage("Verifying payment status with PhonePe...");

        const result = await checkPhonePeOrderStatus(targetOrderId);
        console.log("PHONEPE STATUS RESULT:", result);

        if (result.state === "COMPLETED") {
          const paymentRef = result.transactionId || result.orderId || targetOrderId;

          router.replace({
            pathname: "/(subscription)/subscription",
            params: {
              paymentStatus: "COMPLETED",
              merchantOrderId: targetOrderId,
              transactionId: paymentRef,
              planId,
              SubscriptionName: subscriptionName,
              planTitle,
              amount: String(amount),
              durationDays,
            },
          });
          return;
        }

        if (result.state === "FAILED") {
          setStatus("failed");
          setMessage("Payment failed or was declined. Please try again.");
          return;
        }

        setStatus("pending");
        setMessage(
          `Payment is currently ${result.state || "PENDING"}. If money was deducted, tap "Check Status Again" in a few seconds.`,
        );
      } catch (error) {
        console.log("PHONEPE VERIFY ERROR:", error);
        setStatus("pending");
        setMessage(
          error?.message ||
            "Could not verify payment right now. Please tap 'Check Status Again'.",
        );
      } finally {
        verifyingRef.current = false;
      }
    },
    [
      amount,
      durationDays,
      merchantOrderId,
      planId,
      planTitle,
      subscriptionName,
    ],
  );

  const startPayment = useCallback(async () => {
    if (!subscriptionName || !Number.isFinite(amount) || amount <= 0) {
      setStatus("error");
      setMessage("Subscription plan information is missing or invalid.");
      return;
    }

    try {
      verifyingRef.current = false;
      setStatus("creating");
      setCheckoutUrl("");
      setMessage("Creating PhonePe payment order...");

      const order = await createPhonePeOrder({
        amount,
        phone,
        planName: planTitle || subscriptionName,
      });

      console.log("PHONEPE ORDER CREATED:", {
        merchantOrderId: order.merchantOrderId,
        orderId: order.orderId,
        state: order.state,
      });

      setMerchantOrderId(order.merchantOrderId);
      setCheckoutUrl(order.redirectUrl);
      setStatus("checkout");
    } catch (error) {
      console.log("PHONEPE CREATE ORDER ERROR:", error);
      setStatus("error");
      setMessage(
        error?.message || "Failed to initialize PhonePe payment gateway.",
      );
    }
  }, [amount, phone, planTitle, subscriptionName]);

  useEffect(() => {
    if (startedRef.current) {
      return;
    }
    startedRef.current = true;
    startPayment();
  }, [startPayment]);

  const isCallbackUrl = (url = "") =>
    Boolean(url) &&
    (url.startsWith(PHONEPE_REDIRECT_URL) ||
      url.includes("vibrantiq.local/phonepe-callback"));

  const handleShouldStartLoad = (request) => {
    const url = request?.url || "";

    if (isCallbackUrl(url)) {
      verifyPayment(merchantOrderId);
      return false;
    }

    if (
      url.startsWith("upi://") ||
      url.startsWith("phonepe://") ||
      url.startsWith("tez://") ||
      url.startsWith("paytmmp://")
    ) {
      Linking.openURL(url).catch(() => {
        Alert.alert(
          "App Not Found",
          "Could not open the selected UPI app. Please choose another payment option.",
        );
      });
      return false;
    }

    return true;
  };

  const handleNavigationStateChange = (navState) => {
    const url = navState?.url || "";

    if (isCallbackUrl(url)) {
      verifyPayment(merchantOrderId);
    }
  };

  const handleClose = () => {
    if (status === "checkout" && merchantOrderId) {
      Alert.alert(
        "Cancel Payment?",
        "If you already completed the payment, tap 'Check Status' instead.",
        [
          { text: "Stay", style: "cancel" },
          { text: "Check Status", onPress: () => verifyPayment(merchantOrderId) },
          {
            text: "Close",
            style: "destructive",
            onPress: () => router.back(),
          },
        ],
      );
      return;
    }

    router.back();
  };

  if (status === "checkout" && checkoutUrl) {
    return (
      <SafeAreaView style={styles.webSafeArea} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {planTitle || subscriptionName || "PhonePe Payment"}
            </Text>
            <Text style={styles.headerSubtitle}>
              Pay ₹{amount} • Order: {merchantOrderId}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.verifyBtn}
            onPress={() => verifyPayment(merchantOrderId)}
          >
            <Text style={styles.verifyBtnText}>Verify</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
            <Text style={styles.closeBtnText}>Close</Text>
          </TouchableOpacity>
        </View>

        <WebView
          source={{ uri: checkoutUrl }}
          startInLoadingState
          javaScriptEnabled
          domStorageEnabled
          originWhitelist={["*"]}
          onShouldStartLoadWithRequest={handleShouldStartLoad}
          onNavigationStateChange={handleNavigationStateChange}
          onError={(syntheticEvent) => {
            const failingUrl = syntheticEvent?.nativeEvent?.url || "";
            if (isCallbackUrl(failingUrl)) {
              verifyPayment(merchantOrderId);
            }
          }}
          renderLoading={() => (
            <View style={styles.webLoading}>
              <ActivityIndicator size="large" color="#7C3AED" />
              <Text style={styles.loadingText}>Loading PhonePe checkout...</Text>
            </View>
          )}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.heading}>
            {status === "failed"
              ? "Payment Failed"
              : status === "pending"
                ? "Payment Pending"
                : status === "error"
                  ? "Payment Error"
                  : "PhonePe Payment"}
          </Text>

          <Text style={styles.planName}>
            {planTitle || subscriptionName || "Subscription"}
          </Text>

          <Text style={styles.amount}>₹{Number.isFinite(amount) ? amount : 0}</Text>

          {merchantOrderId ? (
            <Text style={styles.orderId}>Order ID: {merchantOrderId}</Text>
          ) : null}

          <Text style={styles.description}>{message}</Text>

          {(status === "creating" || status === "verifying") && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#7C3AED" />
            </View>
          )}

          {status === "pending" && (
            <TouchableOpacity
              style={styles.payButton}
              onPress={() => verifyPayment(merchantOrderId)}
            >
              <Text style={styles.payButtonText}>Check Status Again</Text>
            </TouchableOpacity>
          )}

          {(status === "failed" || status === "error") && (
            <TouchableOpacity style={styles.payButton} onPress={startPayment}>
              <Text style={styles.payButtonText}>Try Again</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>Go Back</Text>
          </TouchableOpacity>

          <Text style={styles.secureText}>Powered by PhonePe Checkout</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  webSafeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#5F259F",
    gap: 8,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  headerSubtitle: {
    color: "#E9D5FF",
    fontSize: 11,
    marginTop: 2,
  },
  verifyBtn: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  verifyBtnText: {
    color: "#5F259F",
    fontSize: 12,
    fontWeight: "700",
  },
  closeBtn: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  closeBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  webLoading: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F5FF",
  },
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
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#5F259F",
    textAlign: "center",
  },
  planName: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: "700",
    color: "#333333",
    textAlign: "center",
  },
  amount: {
    marginTop: 8,
    fontSize: 36,
    fontWeight: "800",
    color: "#16A34A",
  },
  orderId: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
  },
  description: {
    marginTop: 14,
    color: "#4B5563",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  loadingContainer: {
    marginTop: 22,
    marginBottom: 8,
  },
  loadingText: {
    marginTop: 12,
    color: "#5F259F",
    fontSize: 14,
    fontWeight: "600",
  },
  payButton: {
    width: "100%",
    backgroundColor: "#5F259F",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 24,
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  cancelButton: {
    marginTop: 14,
    paddingVertical: 10,
  },
  cancelButtonText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "600",
  },
  secureText: {
    marginTop: 16,
    color: "#777777",
    fontSize: 12,
  },
});
