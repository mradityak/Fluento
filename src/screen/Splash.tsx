import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, StatusBar } from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';

interface SplashProps {
    navigation: StackNavigationProp<any>;
}

const Splash = ({ navigation }: SplashProps) => {
    useEffect(() => {
        setTimeout(() => {
            navigation.replace('Slide');
        }, 3000);
    }, []);

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor="#007bff" barStyle="light-content" />
            <Image
                source={require('../assets/fluento.png')}
                style={styles.logo}
            />
            <Text style={[styles.text, { fontSize: 34 }]}>FLUENTO</Text>
            <Text style={styles.text}>Speak Fluently, Live Confidently</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
    text: {
        marginTop: 20,
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
    },
});

export default Splash;