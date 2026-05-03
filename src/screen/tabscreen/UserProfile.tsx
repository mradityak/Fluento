import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StackNavigationProp } from '@react-navigation/stack';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

type RootStackParamList = {
    UserProfile: undefined;
    EditProfile: undefined;
    // Add other routes here
};
type UserProfileNavigationProp = StackNavigationProp<RootStackParamList, 'UserProfile'>;


const UserProfile: React.FC = () => {
    const navigation = useNavigation<UserProfileNavigationProp>();
    return (
        <View style={styles.container}>
            {/* Profile Image */}
            <View style={styles.profileImageContainer}>
                <Image
                    source={require('../../assets/fluento.png')} // Replace with your profile image path
                    style={styles.profileImage}
                />
                <TouchableOpacity style={styles.editIcon}>
                    <Text style={styles.editIconText}>✎</Text>
                </TouchableOpacity>
            </View>

            {/* User Details */}
            <Text style={styles.userName}>Emma Watson</Text>
            <Text style={styles.userEmail}>emma.watson@example.com</Text>

            {/* Profile Options */}
            <View style={styles.optionsContainer}>
                <TouchableOpacity
                    style={styles.optionButton}
                    onPress={() => navigation.navigate('EditProfile')}>
                    <Text style={styles.optionText}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionButton}>
                    <Text style={styles.optionText}>Change Password</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionButton}>
                    <Text style={styles.optionText}>Privacy Settings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.optionButton}>
                    <Text style={styles.optionText}>Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        paddingTop: 40,
    },
    profileImageContainer: {
        position: 'relative',
        marginBottom: 20,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#007bff',
    },
    editIcon: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        backgroundColor: '#007bff',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editIconText: {
        fontSize: 20,
        color: '#fff',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    userEmail: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },
    optionsContainer: {
        width: '100%',
        paddingHorizontal: 20,
    },
    optionButton: {
        backgroundColor: '#fff',
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginBottom: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    optionText: {
        fontSize: 16,
        color: '#333',
    },
});

export default UserProfile;