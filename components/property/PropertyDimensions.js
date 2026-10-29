import { View, Text } from "react-native";

export default function PropertyDimensions({ data }) {

  const Road = ({ label, value }) => (
    <View style={{
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    }}>
      <Text style={{ color: "#555" }}>{label}</Text>

      <Text style={{
        color: value ? "#111" : "#DC2626",
        fontWeight: "600"
      }}>
        {value || "No Road"}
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
        color: "#2563EB",
        marginBottom: 15
      }}>
        Property Dimensions
      </Text>

      <Road label="East Side" value={data.PropertyLengthEastSide} />
      <Road label="West Side" value={data.PropertyLengthWestSide} />
      <Road label="North Side" value={data.PropertyLengthNorthSide} />
      <Road label="South Side" value={data.PropertyLengthSouthSide} />

      <Road label="East Road" value={data.GovernmentRoadOnEastSide} />
      <Road label="West Road" value={data.GovernmentRoadOnWestSide} />
      <Road label="North Road" value={data.GovernmentRoadOnNorthSide} />
      <Road label="South Road" value={data.GovernmentRoadOnSouthSide} />

    </View>
  );
}