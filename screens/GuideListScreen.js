import React from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Linking,
} from "react-native";

import guidesData from "../data/guides.json";

export default function GuideListScreen({ route, navigation }) {
    const { trek } = route.params;

    const city = trek["Location"].split(",")[0];

    const filteredGuides = guidesData.guides.filter((g) =>
        g.cities.includes(city)
    );

    const openWhatsApp = (phone, name) => {
        const message = `Hi ${name}, I want to book a guide for ${trek["Trek Name"]}`;
        const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        Linking.openURL(url);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Available Guides</Text>

            <FlatList
                data={filteredGuides}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.name}</Text>

                        <Text style={styles.city}>
                            Available in: {item.cities.join(", ")}
                        </Text>

                        {/* 🔥 BUTTON ROW */}
                        <View style={styles.buttonRow}>

                            {/* WhatsApp */}
                            <TouchableOpacity
                                style={styles.whatsappBtn}
                                onPress={() => openWhatsApp(item.phone, item.name)}
                            >
                                <Text style={styles.buttonText}>WhatsApp</Text>
                            </TouchableOpacity>

                            {/* Confirm Booking */}
                            <TouchableOpacity
                                style={styles.bookBtn}
                                onPress={() =>
                                    navigation.navigate("ConfirmBooking", {
                                        guide: item,
                                        trek,
                                    })
                                }
                            >
                                <Text style={styles.buttonText}>Confirm</Text>
                            </TouchableOpacity>

                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        padding: 16,
    },
    title: {
        color: "#fff",
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    card: {
        backgroundColor: "#111",
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
    },
    name: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    city: {
        color: "#aaa",
        marginVertical: 6,
    },

    /* 🔥 NEW BUTTON ROW */
    buttonRow: {
        flexDirection: "row",
        marginTop: 10,
    },

    whatsappBtn: {
        flex: 1,
        backgroundColor: "#25D366",
        padding: 10,
        borderRadius: 8,
        marginRight: 6,
    },

    bookBtn: {
        flex: 1,
        backgroundColor: "#4da6ff",
        padding: 10,
        borderRadius: 8,
        marginLeft: 6,
    },

    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
    },
});