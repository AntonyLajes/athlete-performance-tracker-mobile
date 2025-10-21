import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack screenOptions={{ headerShown: true }}>
            <Stack.Screen name="sign-in" options={{ headerShown: false, title: "Sign In" }}  />
            <Stack.Screen name="sign-up" options={{ headerShown: true, title: "" }} />
        </Stack>
    )
}