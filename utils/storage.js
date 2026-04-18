import AsyncStorage from "@react-native-async-storage/async-storage";

const BOOKINGS_KEY = "BOOKINGS";

export const saveBooking = async (booking) => {
    try {
        const existing = await AsyncStorage.getItem(BOOKINGS_KEY);
        const bookings = existing ? JSON.parse(existing) : [];

        bookings.push(booking);

        await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch (e) {
        console.log("Error saving booking", e);
    }
};

export const getBookings = async () => {
    try {
        const data = await AsyncStorage.getItem(BOOKINGS_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.log("Error fetching bookings", e);
        return [];
    }
};