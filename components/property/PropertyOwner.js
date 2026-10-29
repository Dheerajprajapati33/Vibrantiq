import { View, Text } from "react-native";

export default function PropertyOwner({ data }) {

  const Row = ({ label, value }) => (
    <View style={{
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    }}>
      <Text style={{ color: "#555", fontWeight: "500" }}>
        {label}
      </Text>

      <Text style={{ color: "#111", fontWeight: "600" }}>
        {value || "No / Not Available"}
      </Text>
    </View>
  );

  return (
    <View style={{
      backgroundColor: "#fff",
      margin: 15,
      padding: 18,
      borderRadius: 18,
      elevation: 5
    }}>

      <Text style={{
        fontSize: 18,
        fontWeight: "700",
        color: "#16A34A",
        marginBottom: 15
      }}>
        Owner Information
      </Text>

      <Row label="Mobile" value={data.PropertyOwnerMobileNumber} />
      <Row label="Total Owners" value={data.PropertyTotalOwners} />
      <Row label="Contact Time" value={data.OwnerContactTime} />
      <Row label="Dealer Type" value={data.OwnersDealer} />

    </View>
  );
}