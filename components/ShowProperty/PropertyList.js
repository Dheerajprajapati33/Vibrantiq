import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function PropertyList({ data, onPress }) {
  if (!data || data.length === 0) {
    return (
      <View style={{ alignItems: "center", marginTop: 30 }}>
        <Text style={{ color: "#777" }}>No Properties Found</Text>
      </View>
    );
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 100, // ⭐ IMPORTANT FIX
      }}
    >
      {data.map((item) => (
        <TouchableOpacity
          key={item.Id}
          onPress={() => onPress(item)}
          style={{
            backgroundColor: "#fff",
            margin: 15,
            padding: 18,
            borderRadius: 20,
            elevation: 5,
          }}
        >
          <Text style={{ fontWeight: "700", color: "#7C3AED" }}>
            Property #{item.Id}
          </Text>

          <Text style={{ marginTop: 5 }}>
            📍 {item.PropertyState}, {item.PropertyCity}
          </Text>

          <Text>🏠 {item.NatureOfProperty}</Text>

          <Text>📐 {item.PropertyTotalArea}</Text>

          <Text style={{ color: "green", fontWeight: "700" }}>
            ₹{item.PropertySaleValue}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
