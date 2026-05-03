import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Button from "../atom/Button";

const CourseCard = (item) => {
    return (
        <View style={styles.courseCard}>
            <Text style={styles.courseTitle}>A Thousand Transformations</Text>
            <Text style={styles.courseSubtitle}>English | Level 1</Text>
            <Text style={styles.courseInstructor}>Grammar | Lina Mask</Text>
            <View style={styles.courseDetails}>
                <Text style={styles.courseDetailText}>8 Hours</Text>
                <Text style={styles.courseDetailText}>4.9 Rating</Text>
                <Text style={styles.courseDetailText}>Teacher</Text>
            </View>
            <Button text="+3 Join Now →" onPress={() => { }} />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
    },
    courseCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    courseTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    courseSubtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 8,
    },
    courseInstructor: {
        fontSize: 14,
        color: '#666',
        marginBottom: 12,
    },
    courseDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    courseDetailText: {
        fontSize: 14,
        color: '#666',
    },
    joinButton: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    joinButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
export default CourseCard;