import { Drawer } from "expo-router/drawer";
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "expo-router/drawer";
import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { getPin } from "@/lib/storage";

import Entypo from '@expo/vector-icons/Entypo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const DrawerContent = (props: DrawerContentComponentProps) => {
    return (
        <View style={{ flex: 1, marginTop: 60, marginBottom: 60, padding: 5 }}>
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>

            <Text>React Native Lessons</Text>
            <Text>2026</Text>
        </View>
    );
};

const TabLayout = () => {
    const router = useRouter();

    useEffect(() => {
        const checkPin = async () => {
            const pin = await getPin();
            if (!pin) {
                router.replace("/pin");
            }
        };

        checkPin();
    }, []);

    return (
        <Drawer
            drawerContent={(props) => <DrawerContent {...props} />}
            screenOptions={{
                swipeEnabled: true,
                swipeEdgeWidth: 100,
                headerShown: true,
                drawerStyle: {
                    backgroundColor: '#fff',
                    width: '70%',
                    borderColor: "#1f1f1f",
                    borderRadius: 0,
                },
                drawerActiveTintColor: '#4b182d',
                drawerActiveBackgroundColor: '#f19ec2',
                drawerItemStyle: {
                    borderRadius: 0,
                    margin: 0
                }
            }}
        >
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: 'Home',
                    drawerIcon: ({ color, size }) => <Entypo name="home" size={size} color={color} />
                }}
            />

            <Drawer.Screen
                name="lists"
                options={{
                    drawerLabel: 'Lists',
                    drawerIcon: ({ color, size }) => <FontAwesome name="list" size={size} color={color} />
                }}
            />

            <Drawer.Screen
                name="animation"
                options={{
                    drawerLabel: 'Animation',
                    drawerIcon: ({ color, size }) => <MaterialCommunityIcons name="animation" size={size} color={color} />
                }}
            />

            <Drawer.Screen
                name="dimension"
                options={{
                    drawerLabel: 'Dimension',
                    drawerIcon: ({ color, size }) => <MaterialIcons name="screen-rotation" size={size} color={color} />
                }}
            />

            <Drawer.Screen
                name="keyboard"
                options={{
                    drawerLabel: 'Keyboard',
                    drawerIcon: ({ color, size }) => <Entypo name="keyboard" size={size} color={color} />
                }}
            />

            <Drawer.Screen
                name="contacts"
                options={{
                    drawerLabel: 'Contacts',
                    drawerIcon: ({ color, size }) => <FontAwesome6 name="contact-book" size={size} color={color} />
                }}
            />
        </Drawer>
    );
};

export default TabLayout;
