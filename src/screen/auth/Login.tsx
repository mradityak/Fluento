import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';
import { LoginButton, AccessToken } from 'react-native-fbsdk-next';

import { NavigationProp } from '@react-navigation/native';
import Button from '../../atom/Button';

const Login = ({ navigation }: { navigation: NavigationProp<any> }) => {
    const [phoneNumber, setPhoneNumber] = React.useState('');

    const handleSendOTP = () => {
        // Add OTP logic here
        console.log('OTP sent to:', phoneNumber);
        navigation.navigate('home');
    };

    return (
        <View style={styles.container}>
            {/* Logo */}
            <Image
                source={require('../../assets/fluento.png')}
                style={styles.logo}
            />

            {/* OTP Login Section */}
            <Text style={styles.title}>Login with OTP</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Phone Number"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
            />
            <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
                <Text style={styles.buttonText}>Send OTP</Text>
            </TouchableOpacity>

            {/* OR Divider */}
            <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
            </View>

            {/* Social Login Section */}
            <Text style={styles.title}>Login with Social Accounts</Text>
            <GoogleSigninButton
                style={styles.socialButton}
                size={GoogleSigninButton.Size.Wide}
                color={GoogleSigninButton.Color.Dark}
                onPress={() => {
                    // Add Google Sign-In logic here
                    console.log('Google Sign-In pressed');
                }}
            />
            {/* <LoginButton
                onLoginFinished={(error: any, result: any) => {
                    if (error) {
                        console.log('Login failed with error: ', error);
                    } else if (result.isCancelled) {
                        console.log('Login was cancelled');
                    } else {
                        AccessToken.getCurrentAccessToken().then((data: any) => {
                            console.log('Facebook Login successful: ', data);
                        });
                    }
                }}
                onLogoutFinished={() => console.log('Logged out')}
            /> */}
            <Button
                text={'Facebook'}
                onPress={''} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 30,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 20,
        backgroundColor: '#fff',
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#007bff',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginVertical: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc',
    },
    dividerText: {
        marginHorizontal: 10,
        color: '#666',
    },
    socialButton: {
        width: '100%',
        height: 50,
        marginBottom: 20,
    },
});

export default Login;