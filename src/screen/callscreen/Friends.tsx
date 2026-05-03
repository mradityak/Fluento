import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';

const Friends = () => {
    const friendsList = [
        { id: '1', name: 'John Doe', online: true, avatar: require('../../assets/fluento.png') },
        { id: '2', name: 'Jane Smith', online: false, avatar: require('../../assets/fluento.png') },
        { id: '3', name: 'Alex Johnson', online: true, avatar: require('../../assets/fluento.png') },
        { id: '4', name: 'Emily Davis', online: false, avatar: require('../../assets/fluento.png') },
        { id: '5', name: 'Michael Brown', online: true, avatar: require('../../assets/fluento.png') },
    ];

    return (
        <View style={styles.container}>
            {/* Friends List */}
            <FlatList
                data={friendsList}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.friendItem}>
                        {/* Friend Avatar */}
                        <Image source={item.avatar} style={styles.avatar} />
                        {/* Friend Name and Online Status */}
                        <View style={styles.friendDetails}>
                            <Text style={styles.friendName}>{item.name}</Text>
                            {item.online && <View style={styles.onlineDot} />}
                            {item.online && <TouchableOpacity style={styles.callButton}>
                                <Text style={styles.callButtonText}>Call</Text>
                            </TouchableOpacity>}
                        </View>
                    </View>
                )}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    listContainer: {
        paddingBottom: 20,
    },
    friendItem: {
        flexDirection: 'row',
        alignItems: 'center',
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
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 16,
    },
    friendDetails: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    friendName: {
        fontSize: 18,
        color: '#333',
    },
    onlineDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#4CAF50', // Green color for online status
    },
    callButton: {
        backgroundColor: '#4CAF50',
        padding: 10,
        borderRadius: 5,
    },
    callButtonText: {
        color: '#fff',
        fontSize: 16,
    },
});

export default Friends;