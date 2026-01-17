// app/posts/_layout.tsx
import { Stack } from "expo-router";

export default function PostLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Normal screens */}
      <Stack.Screen name="index" />

      {/* Modal screen */}
      <Stack.Screen
        name="comments"
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
    </Stack>
  );
}
