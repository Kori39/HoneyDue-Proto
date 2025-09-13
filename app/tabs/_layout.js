// app/(tabs)/_layout.js
import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import CustomTabBar from "../../component/CustomTabBar";

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      {/* Screens */}
      <Stack screenOptions={{ headerShown: false }} />

      {/* Floating TabBar */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <CustomTabBar />
      </View>
    </View>
  );
}