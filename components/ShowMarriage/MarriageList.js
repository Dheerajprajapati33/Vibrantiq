import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function MarriageList({ data, onPress }) {
  if (!data || data.length === 0) {
    return (
      <View style={{ alignItems: "center", marginTop: 30 }}>
        <Text style={{ color: "#777" }}>No Marriage Records Found</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.Id.toString()}
      contentContainerStyle={{ paddingBottom: 100 }}
      renderItem={({ item }) => (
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
            Marriage #{item.Id}
          </Text>

          <Text style={{ marginTop: 5 }}>
            📍 District: {item.District}, Tehsil: {item.Tehsil}
          </Text>

          <Text>👰 Groom: {item.GroomName}</Text>

          <Text>🤵 Bride: {item.BrideName}</Text>
        </TouchableOpacity>
      )}
    />
  );
}
