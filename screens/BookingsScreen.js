import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { useFocusEffect } from "@react-navigation/native";

import { getBookings } from "../utils/storage";
import { auth } from "../firebaseConfig/auth";

export default function BookingsScreen() {
    const [bookings, setBookings] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadBookings();
        }, [])
    );

    const loadBookings = async () => {
        const data = await getBookings();

        // 🔥 CURRENT USER
        const currentUserId = auth.currentUser?.uid;

        // 🔥 FILTER BOOKINGS
        const filtered = data.filter(
            (item) => item.userId === currentUserId
        );

        setBookings(filtered);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Bookings</Text>

            <FlatList
                data={bookings}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={
                    <Text style={styles.empty}>No bookings yet</Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.text}>🏔 {item.trekName}</Text>
                        <Text style={styles.text}>🧑‍🏫 {item.guideName}</Text>
                        <Text style={styles.price}>₹ {item.price}</Text>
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
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 12,
    },
    empty: {
        color: "#888",
        textAlign: "center",
        marginTop: 20,
    },
    card: {
        backgroundColor: "#111",
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
    },
    text: {
        color: "#aaa",
        marginBottom: 4,
    },
    price: {
        color: "#4da6ff",
        fontWeight: "bold",
        marginTop: 6,
    },
});