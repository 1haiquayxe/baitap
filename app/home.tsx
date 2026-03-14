import { View, Text } from "react-native";

export default function Home() {
  return (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "white"
    }}>

      <Text style={{ fontSize: 30, fontWeight: "bold", color: "black" }}>
        Welcome
      </Text>

      <Text style={{ fontSize: 24, color: "black" }}>
        🎉 Home Screen
      </Text>

    </View>
  );
}