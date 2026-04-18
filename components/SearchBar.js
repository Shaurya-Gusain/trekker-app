import React from "react";
import { TextInput, StyleSheet } from "react-native";

export default function SearchBar({ value, onChangeText }) {
    return (
        <TextInput
            placeholder="Search treks..."
            placeholderTextColor="#888"
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: "#111",
        color: "#fff",
        padding: 12,
        borderRadius: 10,
        marginBottom: 12,
    },
});