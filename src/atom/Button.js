import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

const Button = ({ text, onPress }) => {
    return (
        <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>+3 Start Now →</Text>
        </TouchableOpacity>
    );
}
const styles = StyleSheet.create({
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        width: '100%',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        paddingHorizontal: 8,
    },
});
export default Button;