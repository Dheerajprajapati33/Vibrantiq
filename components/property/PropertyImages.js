import { ScrollView, Image, View, Text } from "react-native";

export default function PropertyImages({ images }) {
  return (
    <View style={{ marginTop: 10 }}>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>

        {images.length > 0 ? (
          images.map((item, index) => (
            <Image
              key={index}
              source={{
                uri: `https://multimedia.anklegaming.biz/image/${item}`,
              }}
              style={{
                width: 300,
                height: 220,
                borderRadius: 18,
                marginHorizontal: 10,
              }}
            />
          ))
        ) : (
          <View style={{
            padding: 20,
            backgroundColor: "#F3F4F6",
            borderRadius: 12,
            margin: 10
          }}>
            <Text style={{ color: "#666" }}>
              No Images Available
            </Text>
          </View>
        )}

      </ScrollView>

    </View>
  );
}