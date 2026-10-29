import { Text, View } from "react-native";

const Row = ({ label, value }) => (
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 10,
    }}
  >
    <Text style={{ color: "#555", fontWeight: "500" }}>{label}</Text>

    <Text
      style={{
        color: value ? "#111" : "#DC2626",
        fontWeight: "600",
      }}
    >
      {value || "No"}
    </Text>
  </View>
);

export default function PropertyFeatures({ data }) {
  const yesNo = (val) => (val && val !== "" ? "Yes" : "No");

  return (
    <View
      style={{
        backgroundColor: "#fff",
        margin: 15,
        padding: 18,
        borderRadius: 18,
        elevation: 5,
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          color: "#7C3AED",
          marginBottom: 15,
        }}
      >
        Property Features
      </Text>

      {/* BASIC TYPES */}
      <Row label="Nature Of Property" value={data.NatureOfProperty} />
      <Row label="Property Position" value={data.PropertyPosition} />
      <Row label="Type Sale/Rent" value={data.TypeSaleRent} />

      {/* LEGAL & STATUS */}
      <Row label="Chain Position" value={yesNo(data.PropertyChainPosition)} />
      <Row
        label="Legal Document"
        value={yesNo(data.PropertyOwnerLegalDocument)}
      />

      {/* ROADS */}
      {/* <Row label="East Road" value={data.GovernmentRoadOnEastSide} />
      <Row label="West Road" value={data.GovernmentRoadOnWestSide} />
      <Row label="North Road" value={data.GovernmentRoadOnNorthSide} />
      <Row label="South Road" value={data.GovernmentRoadOnSouthSide} /> */}

      {/* OWNER MODE */}
      <Row label="Owner Mode" value={data.OwnersDealer} />
      <Row label="Chat / Call" value={data.ChatCall} />

      {/* EXTRA INFO */}
      <Row label="Total Owners" value={data.PropertyTotalOwners} />
      <Row label="Contact Time" value={data.OwnerContactTime} />
      <Row
        label="Possession Period"
        value={data.PossessionPeriodAfterAgreement}
      />

      <Row label="Remarks" value={data.AdditionalRemarks} />
    </View>
  );
}
