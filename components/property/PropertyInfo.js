import { View, Text } from "react-native";

export default function PropertyInfo({ data }) {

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
        {value || "Not Available"}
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
        color: "#7C3AED",
        marginBottom: 15
      }}>
        Property Details
      </Text>

      <Row label="State" value={data.PropertyState} />
      <Row label="City" value={data.PropertyCity} />
      <Row label="Tehsil" value={data.PropertyTehsil} />

      <Row label="Landmark" value={data.Landmark} />
      <Row label="PinCode" value={data.PinCode} />

      <Row label="Type" value={data.NatureOfProperty} />
      <Row label="Area" value={data.PropertyTotalArea} />

      <Row label="Price" value={`₹${data.PropertySaleValue}`} />

    </View>
  );
}