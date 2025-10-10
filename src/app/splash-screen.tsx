import { useEffect } from "react";
import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import { SplashScreen as ExpoSplashScreen } from "expo-router";

ExpoSplashScreen.preventAutoHideAsync();

export default function SplashScreen() {
    useEffect(() => {
        const hideSplashScreen = async () => {
            await ExpoSplashScreen.hideAsync();
        };
        hideSplashScreen();
    }, []);

    return (
        <Center>
            <Text>Loading...</Text>
        </Center>
    )
}