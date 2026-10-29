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

import { useLazyShowAdvocateQuery } from "../../redux/advocate/advocateApi";

export default function Court() {
  const [advocates, setAdvocates] = useState([]);

  const [showAdvocate, { isFetching }] = useLazyShowAdvocateQuery();

  useEffect(() => {
    getAdvocates();
  }, []);

  const getAdvocates = async () => {
    try {
      const phone = await AsyncStorage.getItem("userPhone");

      if (!phone) {
        return;
      }

      const response = await showAdvocate(phone).unwrap();

      console.log("ADVOCATE RESPONSE =>", response);

      setAdvocates(response || []);
    } catch (error) {
      console.log("SHOW ADVOCATE ERROR =>", error);

      setAdvocates([]);
    }
  };

  const renderAdvocate = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/CourtDetail",

          params: {
            advocate: JSON.stringify(item),
          },
        })
      }
    >
      <View style={styles.cardHeader}>
        <Text style={styles.title}>Advocate #{item.id || "-"}</Text>

        <Ionicons name="chevron-forward" size={22} color="#7C3AED" />
      </View>

      <Text style={styles.text}>⚖️ Name: {item.AdvocateName || "-"}</Text>

      <Text style={styles.text}>
        📞 Mobile: {item.AdvocateMobileNumber || "-"}
      </Text>

      <Text style={styles.text}>📍 State: {item.StateName || "-"}</Text>

      <Text style={styles.text}>
        🏢 Court: {item.CourtName || "Not Available"}
      </Text>

      <Text style={styles.text}>
        🔢 Registration No: {item.RegistrationNumber || "-"}
      </Text>

      <View style={styles.bottom}>
        <Text style={styles.viewText}>View Complete Details</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#040404" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Advocates</Text>

        <TouchableOpacity onPress={getAdvocates}>
          <Ionicons name="refresh" size={24} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      {isFetching ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#7C3AED" />

          <Text>Loading advocates...</Text>
        </View>
      ) : (
        <FlatList
          data={advocates}
          renderItem={renderAdvocate}
          keyExtractor={(item, index) =>
            item.id ? item.id.toString() : index.toString()
          }
          contentContainerStyle={{
            padding: 15,
            paddingBottom: 30,
          }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="people-outline" size={60} color="#B8A4E8" />

              <Text>No advocate found</Text>
            </View>
          }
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

    paddingHorizontal: 15,

    paddingVertical: 10,
  },

  headerTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: "#040404",
  },

  card: {
    backgroundColor: "#fff",

    padding: 18,

    marginBottom: 15,

    borderRadius: 20,

    elevation: 6,
  },

  cardHeader: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 10,
  },

  title: {
    fontSize: 18,

    fontWeight: "700",

    color: "#7C3AED",
  },

  text: {
    fontSize: 14,

    color: "#444",

    marginBottom: 7,
  },

  bottom: {
    marginTop: 10,

    paddingTop: 10,

    borderTopWidth: 1,

    borderColor: "#EEE",
  },

  viewText: {
    textAlign: "right",

    color: "#7C3AED",

    fontWeight: "700",
  },

  loader: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },

  empty: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 100,
  },
});
