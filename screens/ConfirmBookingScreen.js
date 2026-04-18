import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
} from "react-native";

import { saveBooking } from "../utils/storage";
import { auth } from "../firebaseConfig/auth";

export default function ConfirmBookingScreen({ route, navigation }) {
    const { guide, trek } = route.params;

    const [price, setPrice] = useState("");

    const confirmBooking = async () => {
        if (!price) {
            Alert.alert("Error", "Please enter agreed price");
            return;
        }

        const firebaseUserId = auth.currentUser?.uid;

        if (!firebaseUserId) {
            Alert.alert("Error", "User not logged in");
            return;
        }

        const booking = {
            id: Date.now().toString(),

            // 🔥 USER (AUTO)
            userId: firebaseUserId,

            // 🔥 GUIDE (AUTO)
            guideId: guide.id,
            guideName: guide.name,

            // 🔥 TREK
            trekName: trek["Trek Name"],

            // 🔥 USER INPUT
            price,

            createdAt: new Date().toISOString(),
        };

        await saveBooking(booking);

        Alert.alert("Success", "Booking Confirmed!");

        navigation.navigate("Bookings");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Confirm Booking</Text>

            {/* GUIDE INFO */}
            <Text style={styles.label}>Guide</Text>
            <Text style={styles.value}>{guide.name}</Text>

            {/* TREK INFO */}
            <Text style={styles.label}>Trek</Text>
            <Text style={styles.value}>{trek["Trek Name"]}</Text>

            {/* OPTIONAL: SHOW GUIDE ID */}
            <Text style={styles.label}>Guide ID</Text>
            <Text style={styles.value}>{guide.id}</Text>

            {/* PRICE INPUT */}
            <Text style={styles.label}>Agreed Price (₹)</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter agreed price"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
            />

            {/* CONFIRM BUTTON */}
            <TouchableOpacity style={styles.button} onPress={confirmBooking}>
                <Text style={styles.buttonText}>Confirm Booking</Text>
            </TouchableOpacity>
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
        marginBottom: 20,
    },
    label: {
        color: "#aaa",
        marginTop: 12,
    },
    value: {
        color: "#fff",
        fontSize: 16,
        marginBottom: 6,
    },
    input: {
        backgroundColor: "#111",
        color: "#fff",
        padding: 12,
        borderRadius: 8,
        marginTop: 8,
    },
    button: {
        backgroundColor: "#4da6ff",
        padding: 14,
        borderRadius: 8,
        marginTop: 20,
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 16,
    },
});