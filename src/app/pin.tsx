import { useState, useEffect } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { getPin, savePin } from "@/lib/storage";

const PinScreen = () => {
    const [pin, setPin] = useState("");
    const [savedPin, setSavedPin] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        const loadPin = async () => {
            const p = await getPin();
            setSavedPin(p);
        };
        loadPin();
    }, []);

    const handleSubmit = async () => {
        if (pin.length !== 4) {
            Alert.alert("Помилка", "PIN має бути 4 цифри");
            return;
        }
        if (!savedPin) {
            await savePin(pin);
            router.replace("/(tabs)/profile");
            return;
        }
        if (savedPin === pin) {
            router.replace("/(tabs)/profile");
        } else {
            Alert.alert("Невірний PIN");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {savedPin ? "Введіть PIN" : "Створіть PIN"}
            </Text>

            <TextInput
                style={styles.input}
                value={pin}
                onChangeText={setPin}
                keyboardType="numeric"
                maxLength={4}
                secureTextEntry
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>
                    {savedPin ? "Увійти" : "Створити PIN"}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        textAlign: "center",
        fontSize: 24,
        letterSpacing: 10
    },
    button: {
        backgroundColor: "#6e0e36",
        padding: 15,
        borderRadius: 8,
        alignItems: "center"
    },
    buttonText: { color: "#fff", fontWeight: "bold" }
});

export default PinScreen;
