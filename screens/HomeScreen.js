import React, { useState } from "react";
import { View, FlatList, StyleSheet, StatusBar } from "react-native";
import TrekCard from "../components/TrekCard";
import SearchBar from "../components/SearchBar";
import treksData from "../data/uttarakhand_treks_with_images.json";

export default function HomeScreen({ navigation }) {
    const [search, setSearch] = useState("");

    const treks = treksData.treks;

    const filteredTreks = treks.filter((trek) =>
        trek["Trek Name"].toLowerCase().includes(search.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <SearchBar value={search} onChangeText={setSearch} />

            <FlatList
                data={filteredTreks}
                keyExtractor={(item, index) => index.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TrekCard
                        trek={item}
                        onPress={() =>
                            navigation.navigate("TrekDetails", { trek: item })
                        }
                    />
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
        paddingTop: 50,
    },
});