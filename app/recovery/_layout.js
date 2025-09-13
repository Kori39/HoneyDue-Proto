import { Stack } from "expo-router";

export default function RecoveryLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,          // hide headers for fullscreen flow
        animation: "slide_from_right", // smooth screen transitions
        contentStyle: {
          backgroundColor: "#fff",   // default background
        },
      }}
    >
      <Stack.Screen name="recoveryQuiz" />     {/* app/recovery/quiz.js */}
    
    </Stack>
  );
}
