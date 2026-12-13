import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGetPlansQuery } from "../../redux/Plan/PlanApi";

export default function Subscription() {
  const params = useLocalSearchParams();

  const [selectedPlanId, setSelectedPlanId] = useState("");

  const [paymentLoading, setPaymentLoading] = useState(false);

  const [activePlan, setActivePlan] = useState(null);
  const [userPhone, setUserPhone] = useState("");

  const paymentRunningRef = useRef(false);
  const handledOrderRef = useRef("");

  useEffect(() => {
    const getUserPhone = async () => {
      try {
        const phone = await AsyncStorage.getItem("userPhone");

        console.log("ASYNC STORAGE PHONE:", phone);

        if (phone) {
          setUserPhone(phone);
        }
      } catch (error) {
        console.log("PHONE GET ERROR:", error);
      }
    };

    getUserPhone();
  }, []);

  const {
    data: apiPlans = [],
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetPlansQuery();

  const extraLocalPlans = [
    {
      id: "local-2001-2year",
      planName: "2 Year Plan",
      title: "Premium 2 Year Plan",
      duration: 730,
      amount: 2001,
      description: "Full access to all premium services for 2 years.",
      status: "Active",
      isLocal: true,
    },
  ];

  const plans = [...apiPlans, ...extraLocalPlans];

  const getDurationDays = (duration) => {
    return Number(duration || 0);
  };

  useEffect(() => {
    const paymentStatus = Array.isArray(params.paymentStatus)
      ? params.paymentStatus[0]
      : params.paymentStatus;
    const merchantOrderId = Array.isArray(params.merchantOrderId)
      ? params.merchantOrderId[0]
      : params.merchantOrderId;

    if (
      paymentStatus !== "COMPLETED" ||
      !merchantOrderId ||
      handledOrderRef.current === merchantOrderId
    ) {
      return;
    }

    handledOrderRef.current = merchantOrderId;

    const getParamValue = (value) =>
      Array.isArray(value) ? value[0] : value || "";

    const durationDays = getDurationDays(getParamValue(params.durationDays));
    const subscriptionStartDate = new Date();
    const subscriptionExpiryDate = new Date(subscriptionStartDate);
    subscriptionExpiryDate.setDate(
      subscriptionExpiryDate.getDate() + durationDays,
    );

    const activatedPlan = {
      planId: getParamValue(params.planId),
      subscriptionName: getParamValue(params.SubscriptionName),
      planTitle: getParamValue(params.planTitle),
      amount: Number(getParamValue(params.amount) || 0),
      duration: getParamValue(params.durationDays),
      durationDays,
      paymentId: getParamValue(params.transactionId) || merchantOrderId,
      subscriptionStatus: "active",
      startDate: subscriptionStartDate.toISOString(),
      expiryDate: subscriptionExpiryDate.toISOString(),
    };

    setActivePlan(activatedPlan);
    console.log("PHONEPE ACTIVE PLAN:", activatedPlan);

    Alert.alert(
      "Payment Successful",
      `${activatedPlan.subscriptionName || "Subscription"} payment completed successfully.\n\nOrder ID: ${merchantOrderId}`,
    );
  }, [params]);

  const handleSubscribe = async (plan) => {
    if (paymentLoading || paymentRunningRef.current) {
      return;
    }

    if (!plan?.amount || plan.amount <= 0) {
      Alert.alert("Invalid Plan", "This plan has an invalid amount.");

      return;
    }

    try {
      paymentRunningRef.current = true;

      setSelectedPlanId(plan.id);
      setPaymentLoading(true);

      console.log("SELECTED API PLAN:", plan);

      router.push({
        pathname: "/(phonepe)/phonepe-payment",
        params: {
          planId: String(plan.id || ""),
          SubscriptionName: String(plan.planName || ""),
          planTitle: String(plan.title || plan.planName || ""),
          amount: String(plan.amount),
          durationDays: String(plan.duration || ""),
          phone: String(userPhone || ""),
        },
      });
    } catch (paymentError) {
      console.log("SUBSCRIPTION PAYMENT ERROR:", paymentError);

      Alert.alert(
        "Payment Error",
        paymentError?.message || "Something went wrong while opening PhonePe.",
      );
    } finally {
      paymentRunningRef.current = false;
      setSelectedPlanId("");
      setPaymentLoading(false);
    }
  };

  const renderLoading = () => (
    <View style={styles.centerContainer}>
      <ActivityIndicator size="large" color="#7C3AED" />

      <Text style={styles.loadingText}>Loading subscription plans...</Text>
    </View>
  );

  const renderError = () => (
    <View style={styles.errorCard}>
      <Text style={styles.errorTitle}>Plans load nahi ho paaye</Text>

      <Text style={styles.errorText}>
        Internet connection check karke dobara try karein.
      </Text>

      <Text style={styles.debugError}>
        {error?.status ? `Error status: ${error.status}` : ""}
      </Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.retryButton}
        onPress={refetch}
      >
        <Text style={styles.retryButtonText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={refetch}
            colors={["#7C3AED"]}
            tintColor="#7C3AED"
          />
        }
      >
        <View style={styles.header}>
          <Text style={styles.title}>Subscription Plans</Text>

          <Text style={styles.subtitle}>
            Choose a plan to continue using premium services
          </Text>
        </View>

        {activePlan && (
          <View style={styles.activePlanCard}>
            <Text style={styles.activePlanLabel}>ACTIVE PLAN</Text>

            <Text style={styles.activePlanTitle}>
              {activePlan.subscriptionName}
            </Text>

            <Text style={styles.activePlanText}>
              Amount: ₹{activePlan.amount}
            </Text>

            <Text style={styles.activePlanText}>
              Duration: {activePlan.duration}
            </Text>

            <Text style={styles.activePlanText}>
              Payment ID: {activePlan.paymentId || "Not available"}
            </Text>

            {activePlan.durationDays > 0 && (
              <Text style={styles.activePlanText}>
                Valid until:{" "}
                {new Date(activePlan.expiryDate).toLocaleDateString()}
              </Text>
            )}
          </View>
        )}

        {isLoading ? (
          renderLoading()
        ) : isError ? (
          renderError()
        ) : plans.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No plans available</Text>

            <Text style={styles.emptyText}>
              Subscription plans abhi available nahi hain.
            </Text>

            <TouchableOpacity style={styles.retryButton} onPress={refetch}>
              <Text style={styles.retryButtonText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.plansContainer}>
            {plans.map((plan) => {
              const isPaying = paymentLoading && selectedPlanId === plan.id;

              const isCurrentPlan = activePlan?.planId === plan.id;

              return (
                <View
                  key={plan.id}
                  style={[
                    styles.planCard,

                    isCurrentPlan && styles.currentPlanCard,
                  ]}
                >
                  {isCurrentPlan && (
                    <View style={styles.activeBadge}>
                      <Text style={styles.activeBadgeText}>ACTIVE</Text>
                    </View>
                  )}

                  <Text style={styles.planName}>{plan.planName}</Text>

                  <Text style={styles.planTitle}>{plan.title}</Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.currency}>₹</Text>

                    <Text style={styles.planPrice}>{plan.amount}</Text>
                  </View>

                  <View style={styles.durationBadge}>
                    <Text style={styles.durationBadgeText}>
                      {plan.duration} Days
                    </Text>
                  </View>

                  <Text style={styles.planDesc}>{plan.description}</Text>

                  <Text style={styles.nonRefundableText}>
                    Amount Not Refundable
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    disabled={paymentLoading || isCurrentPlan}
                    style={[
                      styles.planButton,

                      paymentLoading && styles.disabledButton,

                      isCurrentPlan && styles.activePlanButton,
                    ]}
                    onPress={() => handleSubscribe(plan)}
                  >
                    {isPaying ? (
                      <View style={styles.loadingRow}>
                        <ActivityIndicator size="small" color="#FFFFFF" />

                        <Text style={styles.planButtonText}>
                          Opening PhonePe...
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.planButtonText}>
                        {isCurrentPlan
                          ? "Plan Active"
                          : `Subscribe for ₹${plan.amount}`}
                      </Text>
                    )}
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        <Text style={styles.secureText}>
          Secure payment powered by PhonePe
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F5FF",
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#6D28D9",
  },

  subtitle: {
    marginTop: 6,
    color: "#444444",
    fontSize: 16,
    lineHeight: 23,
    textAlign: "center",
  },

  centerContainer: {
    minHeight: 300,
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: 14,
    color: "#6D28D9",
    fontSize: 15,
    fontWeight: "600",
  },

  plansContainer: {
    marginTop: 10,
  },

  planCard: {
    position: "relative",
    marginBottom: 20,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,

    elevation: 6,

    shadowColor: "#7C3AED",

    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  currentPlanCard: {
    borderWidth: 2,
    borderColor: "#22C55E",
  },

  activeBadge: {
    position: "absolute",
    top: 14,
    right: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#DCFCE7",
    borderRadius: 20,
  },

  activeBadgeText: {
    color: "#15803D",
    fontSize: 11,
    fontWeight: "800",
  },

  planName: {
    paddingRight: 70,
    color: "#6D28D9",
    fontSize: 21,
    fontWeight: "800",
  },

  planTitle: {
    marginTop: 5,
    color: "#4B5563",
    fontSize: 15,
    fontWeight: "600",
  },

  priceRow: {
    marginTop: 15,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  currency: {
    marginTop: 5,
    color: "#16A34A",
    fontSize: 20,
    fontWeight: "800",
  },

  planPrice: {
    color: "#16A34A",
    fontSize: 34,
    fontWeight: "800",
  },

  durationBadge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#EDE9FE",
    borderRadius: 20,
  },

  durationBadgeText: {
    color: "#6D28D9",
    fontSize: 12,
    fontWeight: "700",
  },

  planDesc: {
    marginTop: 14,
    color: "#444444",
    fontSize: 14,
    lineHeight: 21,
  },

  nonRefundableText: {
    marginTop: 10,
    marginBottom: 16,
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
  },

  planButton: {
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    backgroundColor: "#7C3AED",
    borderRadius: 14,
  },

  disabledButton: {
    opacity: 0.65,
  },

  activePlanButton: {
    backgroundColor: "#16A34A",
  },

  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  planButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  secureText: {
    marginTop: 5,
    color: "#6B7280",
    fontSize: 13,
    textAlign: "center",
  },

  activePlanCard: {
    marginBottom: 20,
    padding: 18,
    backgroundColor: "#ECFDF5",
    borderWidth: 1,
    borderColor: "#86EFAC",
    borderRadius: 18,
  },

  activePlanLabel: {
    marginBottom: 6,
    color: "#15803D",
    fontSize: 12,
    fontWeight: "800",
  },

  activePlanTitle: {
    marginBottom: 8,
    color: "#166534",
    fontSize: 19,
    fontWeight: "800",
  },

  activePlanText: {
    marginTop: 3,
    color: "#166534",
    fontSize: 13,
  },

  errorCard: {
    marginTop: 20,
    padding: 24,
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 20,
  },

  errorTitle: {
    color: "#B91C1C",
    fontSize: 19,
    fontWeight: "800",
  },

  errorText: {
    marginTop: 8,
    color: "#7F1D1D",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
  },

  debugError: {
    marginTop: 5,
    color: "#991B1B",
    fontSize: 12,
  },

  retryButton: {
    marginTop: 18,
    minWidth: 130,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "#7C3AED",
    borderRadius: 12,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  emptyCard: {
    marginTop: 20,
    padding: 25,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
  },

  emptyTitle: {
    color: "#374151",
    fontSize: 19,
    fontWeight: "800",
  },

  emptyText: {
    marginTop: 8,
    color: "#6B7280",
    fontSize: 14,
    textAlign: "center",
  },
});
