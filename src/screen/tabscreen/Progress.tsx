import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import ProfileHeader from '../../molecules/ProfileHeader';

const Progress = () => {
    return (
        <View style={styles.container}>
            <ProfileHeader
                name={''}
                image={''} />
            <ScrollView style={styles.container}>
                {/* Completed Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Completed</Text>
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBarBackground}>
                            <View style={[styles.progressBarFill, { width: '12%' }]} />
                        </View>
                        <Text style={styles.progressText}>12%</Text>
                    </View>
                </View>

                {/* Productivity Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>YOUR PRODUCTIVITY</Text>
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBarBackground}>
                            <View style={[styles.progressBarFill, { width: '70%' }]} />
                        </View>
                        <Text style={styles.progressText}>70%</Text>
                    </View>
                </View>

                {/* Points Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>250 Points</Text>
                    <Text style={styles.pointsSubtitle}>Keep going to unlock more achievements!</Text>
                </View>

                {/* Profiles Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Profiles</Text>
                    <Text style={styles.profilesText}>View and manage your learning profiles.</Text>
                </View>



            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    progressBarBackground: {
        flex: 1,
        height: 10,
        backgroundColor: '#e0e0e0',
        borderRadius: 5,
        marginRight: 10,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#007bff',
        borderRadius: 5,
    },
    progressText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    pointsSubtitle: {
        fontSize: 14,
        color: '#666',
        marginTop: 8,
    },
    profilesText: {
        fontSize: 14,
        color: '#666',
    },
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderTopWidth: 1,
        borderTopColor: '#ddd',
    },
    navButton: {
        alignItems: 'center',
    },
    navText: {
        fontSize: 14,
        color: '#333',
    },
});

export default Progress;