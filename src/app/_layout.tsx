import { View, ActivityIndicator } from "react-native";
import { Slot, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";
import { getPin } from "@/lib/storage";

const InitialLayout = () => {
    const { token, isLoading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === "(auth)";
        const inPinScreen = segments[0] === "pin";

        const checkPin = async () => {
            const pin = await getPin();
            if (!token) {
                if (!inAuthGroup) router.replace("/(auth)/login");
                return;
            }
            if (token && inAuthGroup) {
                router.replace("/pin");
                return;
            }
            if (token && !pin && !inPinScreen) {
                router.replace("/pin");
                return;
            }
        };

        checkPin();
    }, [token, isLoading, segments]);

    if (isLoading) {
        return (
            <View style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center"
            }}>
                <ActivityIndicator size="large" color="#6e0e36" />
            </View>
        );
    }

    return <Slot />;
};

const RootLayout = () => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <AuthProvider>
                    <InitialLayout />
                </AuthProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
};

export default RootLayout;
