import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import ProfileHeader from '../molecules/ProfileHeader';
import CourseCard from '../molecules/CourseCard';

import { NavigationProp } from '@react-navigation/native';

type HomeProps = {
    navigation: NavigationProp<any>;
};

const Home = ({ navigation }: HomeProps) => {
    return (
        <View style={styles.container}>
            <ProfileHeader
                name={'Emma'}
                image={'../assets/fluento.png'} />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 44 }}>



                {/* My Course Section */}
                {/* <Text style={styles.sectionTitle}>My Course</Text> */}


                {/* Course Card */}
                <View style={styles.courseCard}>
                    <Text style={styles.courseTitle}>A Thousand Transformations</Text>
                    <Text style={styles.courseSubtitle}>English | Level 1</Text>
                    <Text style={styles.courseInstructor}>Grammar | Lina Mask</Text>
                    <View style={styles.courseDetails}>
                        <Text style={styles.courseDetailText}>8 Hours</Text>
                        <Text style={styles.courseDetailText}>4.9 Rating</Text>
                        <Text style={styles.courseDetailText}>Teacher</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('AudioCalls')} style={styles.joinButton}>
                        <Text style={styles.joinButtonText}>+3 Join Now →</Text>
                    </TouchableOpacity>
                </View>

                {/* Course 2 Section */}
                <Text style={styles.sectionTitle}>COURSE</Text>
                <CourseCard />
                <CourseCard />
                <CourseCard />


                {/* Add another course card here if needed */}

                {/* Bottom Navigation */}



            </ScrollView>
            {/* <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navButton}>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navButton}>
                    <Text style={styles.navText}>Course</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navButton}>
                    <Text style={styles.navText}>Progress</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navButton}>
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
            </View> */}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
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
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    categoryContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    categoryButton: {
        backgroundColor: '#007bff',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    categoryText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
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
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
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
});

export default Home;