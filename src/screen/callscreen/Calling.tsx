import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Animated, { Easing, useSharedValue, useAnimatedStyle, withRepeat, withTiming } from 'react-native-reanimated';
import Sound from 'react-native-sound';
import Button from '../../atom/Button';

const Calling = () => {
    const [callConnected, setCallConnected] = useState(false);
    const [callDuration, setCallDuration] = useState(0);
    const scale = useSharedValue(1); // For animation

    // Play ringing tone
    useEffect(() => {
        const ringingTone = new Sound('ringtone.mp3', Sound.MAIN_BUNDLE, (error) => {
            if (error) {
                console.log('Failed to load ringing tone', error);
                return;
            }
            ringingTone.play(); // Play the ringing tone
        });

        // Simulate call connection after 5 seconds
        const timeout = setTimeout(() => {
            setCallConnected(true);
            ringingTone.stop(); // Stop the ringing tone
            startCallTimer(); // Start the call duration timer
        }, 5000);

        return () => {
            clearTimeout(timeout);
            ringingTone.release(); // Release the sound resource
        };
    }, []);

    // Start call duration timer
    const startCallTimer = () => {
        setInterval(() => {
            setCallDuration((prev) => prev + 1); // Increment call duration every second
        }, 1000);
    };

    // Animation for the user image
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
        };
    });

    // Start the animation
    useEffect(() => {
        scale.value = withRepeat(
            withTiming(1.2, { duration: 1000, easing: Easing.ease }),
            -1, // Infinite loop
            true // Reverse the animation
        );
    }, []);

    return (
        <View style={styles.container}>
            {/* User Image with Animation */}
            <Animated.View style={[styles.imageContainer, animatedStyle]}>
                <Image
                    source={require('../../assets/fluento.png')} // Replace with your user image
                    style={styles.userImage}
                />
            </Animated.View>

            {/* User Name */}
            <Text style={styles.userName}>John Doe</Text>

            {/* Call Status */}
            {callConnected ? (
                <Text style={styles.callStatus}>Call Duration: {callDuration}s</Text>
            ) : (
                <Text style={styles.callStatus}>Ringing...</Text>
            )}
            <View style={{ position: 'absolute', bottom: 20 }}>
                <Button
                    text={''}
                    onPress={''} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    imageContainer: {
        width: 150,
        height: 150,
        borderRadius: 75,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#007bff',
    },
    userImage: {
        width: 140,
        height: 140,
        borderRadius: 70,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
    },
    callStatus: {
        fontSize: 18,
        color: '#666',
        marginTop: 10,
    },
});

export default Calling;