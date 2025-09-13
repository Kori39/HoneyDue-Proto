import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

// Keep splash screen visible while we load resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BricolageGrotesqueExtraLight: require("../assets/fonts/BricolageGrotesque-ExtraLight.ttf"),
    BricolageGrotesqueLight: require("../assets/fonts/BricolageGrotesque-Light.ttf"),
    BricolageGrotesqueRegular: require("../assets/fonts/BricolageGrotesque-Regular.ttf"),
    BricolageGrotesqueMedium: require("../assets/fonts/BricolageGrotesque-Medium.ttf"),
    BricolageGrotesqueSemiBold: require("../assets/fonts/BricolageGrotesque-SemiBold.ttf"),
    BricolageGrotesqueBold: require("../assets/fonts/BricolageGrotesque-Bold.ttf"),
    BricolageGrotesqueExtraBold: require("../assets/fonts/BricolageGrotesque-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null; // or a custom loader
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Onboarding stack */}
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />

      {/* Tabs as the main app */}
      <Stack.Screen name="tabs" options={{ headerShown: false }} />
    </Stack>
  );
}
