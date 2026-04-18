import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfig/auth';

const ProfileScreen = () => {
    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Text style={styles.title}>Profile</Text>
            <TouchableOpacity style={styles.button} onPress={handleLogout}>
                <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        padding: 16,
        paddingTop: 50,
    },
    title: {
        color: '#fff',
        fontSize: 22,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#4da6ff',
        padding: 14,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
    },
});

export default ProfileScreen;
