import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const AudioCall = ({ navigation }) => {
    const [selectedFilter, setSelectedFilter] = useState('All'); // State for selected filter
    const [callHistory, setCallHistory] = useState([
        { id: '1', name: 'John Doe', gender: 'Male', time: '10:30 AM', date: '2023-10-01' },
        { id: '2', name: 'Jane Smith', gender: 'Female', time: '11:15 AM', date: '2023-10-01' },
        { id: '3', name: 'Alex Johnson', gender: 'Male', time: '12:00 PM', date: '2023-10-01' },
        { id: '4', name: 'Emily Davis', gender: 'Female', time: '01:45 PM', date: '2023-10-01' },
    ]);

    // Filter call history based on selected filter
    const filteredCallHistory = callHistory.filter((item) => {
        if (selectedFilter === 'All') return true;
        return item.gender === selectedFilter;
    });

    return (
        <View style={styles.container}>
            {/* Filter Options */}
            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[styles.filterButton, selectedFilter === 'Male' && styles.selectedFilter]}
                    onPress={() => setSelectedFilter('Male')}
                >
                    <Text style={styles.filterText}>Male</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, selectedFilter === 'Female' && styles.selectedFilter]}
                    onPress={() => setSelectedFilter('Female')}
                >
                    <Text style={styles.filterText}>Female</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, selectedFilter === 'All' && styles.selectedFilter]}
                    onPress={() => setSelectedFilter('All')}
                >
                    <Text style={styles.filterText}>All</Text>
                </TouchableOpacity>
            </View>

            {/* Call History List */}
            <FlatList
                data={filteredCallHistory}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.callItem}>
                        <Text style={styles.callName}>{item.name}</Text>
                        <Text style={styles.callDetails}>
                            {item.gender} | {item.time} | {item.date}
                        </Text>
                    </View>
                )}
                contentContainerStyle={styles.listContainer}
            />

            {/* Bottom Button */}
            <TouchableOpacity onPress={() => navigation.navigate('Calls')} style={styles.bottomButton}>
                <Text style={styles.bottomButtonText}>Connect for Call</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    filterButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        backgroundColor: '#e0e0e0',
        borderRadius: 8,
        marginHorizontal: 4,
    },
    selectedFilter: {
        backgroundColor: '#007bff',
    },
    filterText: {
        fontSize: 16,
        color: '#333',
    },
    listContainer: {
        paddingBottom: 80, // Space for the bottom button
    },
    callItem: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    callName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    callDetails: {
        fontSize: 14,
        color: '#666',
    },
    bottomButton: {
        position: 'absolute',
        bottom: 20,
        left: 16,
        right: 16,
        backgroundColor: '#007bff',
        paddingVertical: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    bottomButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AudioCall;