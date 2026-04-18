import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TrekCard({ trek, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>

            {/* 🔥 IMAGE SECTION */}
            <View style={styles.imageContainer}>
                <Image
                    source={{
                        uri: trek["Image"] || "https://images.unsplash.com/photo-1605640840605-14ac1855827b",
                    }}
                    style={styles.image}
                />

                {/* Difficulty Badge */}
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{trek["Grade"]}</Text>
                </View>

                {/* Bookmark Icon */}
                <Ionicons
                    name="bookmark-outline"
                    size={22}
                    color="#fff"
                    style={styles.bookmark}
                />
            </View>

            {/* 🔥 INFO SECTION */}
            <View style={styles.info}>
                <View style={styles.row}>
                    <Text style={styles.rating}>⭐ 4.8</Text>
                    <Text style={styles.tag}>{trek["Days"]}D</Text>
                    <Text style={styles.tag}>{trek["Altitude"]}</Text>
                </View>

                <Text style={styles.title}>{trek["Trek Name"]}</Text>
                <Text style={styles.location}>📍 {trek["Location"]}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        marginBottom: 16,
        overflow: "hidden",
        elevation: 3, // Android shadow
    },

    imageContainer: {
        position: "relative",
    },

    image: {
        width: "100%",
        height: 180, // 🔥 big image
    },

    badge: {
        position: "absolute",
        top: 10,
        left: 10,
        backgroundColor: "#fff",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },

    badgeText: {
        color: "#ff7a00",
        fontWeight: "600",
    },

    bookmark: {
        position: "absolute",
        top: 10,
        right: 10,
    },

    info: {
        padding: 12,
    },

    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 6,
    },

    rating: {
        marginRight: 10,
        fontWeight: "600",
    },

    tag: {
        backgroundColor: "#eee",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
        marginRight: 6,
        fontSize: 12,
    },

    title: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 4,
    },

    location: {
        color: "#777",
        marginTop: 4,
        fontSize: 13,
    },
});