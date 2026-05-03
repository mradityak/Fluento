import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const ProfileHeader = ({ name, image }) => {
    return (
        <View style={styles.header}>
            <Text style={styles.greeting}>Hi, Emma</Text>
            <View style={styles.profileImageContainer}>
                <Image
                    source={require('../assets/fluento.png')} // Replace with your profile image path
                    style={styles.profileImage}
                />
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 10,
    },
    text: {
        fontSize: 20,
    },
    profileImageContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#007bff',
    },
    header: {
        marginBottom: 20,
        backgroundColor: '#007bff',
        padding: 16,
        borderRadius: 12,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 20,
    },
});
export default ProfileHeader;