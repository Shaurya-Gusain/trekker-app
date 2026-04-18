import React from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from "react-native";

export default function TrekDetailsScreen({ route, navigation }) {
    const { trek } = route.params;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{trek["Trek Name"]}</Text>

            <Text style={styles.text}>📍 {trek["Location"]}</Text>
            <Text style={styles.text}>🏔 {trek["Altitude"]}</Text>
            <Text style={styles.text}>📏 {trek["Trek Distance"]}</Text>
            <Text style={styles.text}>📅 {trek["Days"]} days</Text>
            <Text style={styles.text}>🔥 {trek["Grade"]}</Text>
            <Text style={styles.text}>🌦 {trek["Season"]}</Text>

            <Text style={styles.section}>Description</Text>
            <Text style={styles.description}>{trek["Description"]}</Text>

            {/* 🔥 UPDATED BUTTON */}
            <TouchableOpacity
                style={styles.bookButton}
                onPress={() => navigation.navigate("GuideList", { trek })}
            >
                <Text style={styles.bookText}>BOOK GUIDE</Text>
            </TouchableOpacity>
        </ScrollView>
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
        marginBottom: 10,
    },
    text: {
        color: "#aaa",
        marginBottom: 6,
    },
    section: {
        color: "#fff",
        fontSize: 18,
        marginTop: 15,
        marginBottom: 5,
    },
    description: {
        color: "#ccc",
        lineHeight: 20,
    },

    /* 🔥 NEW BUTTON STYLE */
    bookButton: {
        backgroundColor: "#4da6ff",
        padding: 14,
        borderRadius: 8,
        marginTop: 20,
    },
    bookText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 16,
    },
});