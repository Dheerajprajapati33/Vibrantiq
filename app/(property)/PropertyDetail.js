import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import OwnerActions from "../../components/property/OwnerActions";
import PropertyDimensions from "../../components/property/PropertyDimensions";
import PropertyFeatures from "../../components/property/PropertyFeatures";
import PropertyImages from "../../components/property/PropertyImages";
import PropertyInfo from "../../components/property/PropertyInfo";
/* import PropertyOwner from "../../components/property/PropertyOwner"; */
import PropertyVideos from "../../components/property/PropertyVideos";

const { width } = Dimensions.get("window");

export default function PropertyDetail() {
  const { property } = useLocalSearchParams();
  const data = JSON.parse(property);

  const images = [
    data.PropertyImage,
    data.PropertyImage1,
    data.PropertyImage2,
    data.PropertyImage3,
    data.PropertyImage4,
  ].filter(Boolean);

  const videos = [data.PropertyVideo, data.PropertyVideo1].filter(Boolean);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Property Details</Text>

        <View style={{ width: 26 }} />
      </View>

      {/* CONTENT */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <PropertyImages images={images} />

        <PropertyVideos videos={videos} />

        <PropertyInfo data={data} />

        {/* <PropertyOwner data={data} /> */}

        <PropertyDimensions data={data} />

        <PropertyFeatures data={data} />

        <OwnerActions data={data} />
      </ScrollView>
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

    paddingTop: 55,
    paddingBottom: 15,
    paddingHorizontal: 15,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,

    elevation: 10,
  },

  headerTitle: {
    fontSize: width * 0.05, // ⭐ responsive text
    fontWeight: "700",
    color: "#fff",
  },

  backBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 6,
    borderRadius: 10,
  },

  scrollContent: {
    paddingBottom: 50, // ⭐ IMPORTANT for bottom safe area
  },
});
