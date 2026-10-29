import { View, TouchableOpacity, Text, Linking } from "react-native";

export default function OwnerActions({ data }) {

  const phone = data.PropertyOwnerMobileNumber;

  const openCall = () => {
    Linking.openURL(`tel:${phone}`);
  };

  const openChat = () => {
    Linking.openURL(`https://wa.me/${phone}`);
  };

  return (
    <View style={{
      flexDirection: "row",
      justifyContent: "space-between",
      margin: 15
    }}>

      {(data.ChatCall === "Direct Call" || data.ChatCall === "Both") && (
        <TouchableOpacity
          onPress={openCall}
          style={{
            flex: 1,
            backgroundColor: "#16A34A",
            padding: 14,
            borderRadius: 12,
            marginRight: 8,
            alignItems: "center"
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>
            Call Owner
          </Text>
        </TouchableOpacity>
      )}

      {(data.ChatCall === "Chat" || data.ChatCall === "Both") && (
        <TouchableOpacity
          onPress={openChat}
          style={{
            flex: 1,
            backgroundColor: "#7C3AED",
            padding: 14,
            borderRadius: 12,
            marginLeft: 8,
            alignItems: "center"
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>
            Chat Owner
          </Text>
        </TouchableOpacity>
      )}

    </View>
  );
}