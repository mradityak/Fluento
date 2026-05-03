import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, Dimensions, Image, TouchableOpacity } from "react-native";
import { slide1, slide2, slide3, slide4 } from "../../values/Images";
const { width } = Dimensions.get('window');


const slides = [
    {
        id: '1',
        heading: 'Learn Fluento',
        title: 'Welcome to Fluento',
        description: "Start learning English today with fun, interactive lessons designed for all levels. Whether you are a beginner or looking to refine your skills, we have got you covered. Let's get started!",
        image: slide1,
    },
    {
        id: '2',
        heading: 'Speak Fluento',
        title: 'Unlock a World of Opportunities',
        description: "Mastering English opens doors to new cultures, careers, and connections. Tap 'Get Started' to begin your adventure and take the first step toward fluency.",
        image: slide2,
    },
    {
        id: '3',
        heading: 'Master Fluento',
        title: 'Learn English, Your Way',
        description: "Personalized lessons, real-life conversations, and engaging exercises await you. Ready to boost your confidence and skills? Let’s dive in!",
        image: slide3,
    },
    {
        id: '4',
        heading: 'Explore Fluento',
        title: 'Your Path to Fluency Starts Here',
        description: "Join millions of learners worldwide and discover the easiest way to learn English. Tap 'Get Started' and let’s make learning fun and effective!",
        image: slide4,
    },
];

interface SlideProps {
    item: {
        id: string;
        heading: string;
        title: string;
        description: string;
        image: any;
    };
}

const Slide: React.FC<SlideProps> = ({ item }) => {
    console.log('item=====', item);
    return (
        <View style={styles.slide}>
            <Text style={styles.heading}>{item.heading}</Text>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
        </View>
    );
};

import { NavigationProp } from '@react-navigation/native';

interface GetStartedSliderProps {
    navigation: NavigationProp<any>;
}

const GetStartedSlider: React.FC<GetStartedSliderProps> = ({ navigation }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);

    const handleScroll = (event: any) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const index = Math.round(contentOffsetX / width);
        setCurrentIndex(index);
    };

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            scrollViewRef.current?.scrollTo({ x: width * (currentIndex + 1), animated: true });
        } else {
            // Navigate to the main app or perform another action
            console.log('Get Started!');
            navigation.navigate('Login')
        }
    };
    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {slides.map((item) => (
                    <Slide key={item.id} item={item} />
                ))}
            </ScrollView>
            <View style={styles.pagination}>
                {slides.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.paginationDot,
                            currentIndex === index && styles.paginationDotActive,
                        ]}
                    />
                ))}
            </View>
            <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>
                    {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
                </Text>
            </TouchableOpacity>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    slide: {
        width,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    heading: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        marginTop: 50,
        fontSize: 38,
        fontWeight: 'bold'

    },
    image: {
        width: '100%',
        height: 400,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        color: '#666',
    },
    pagination: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 100,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#ccc',
        marginHorizontal: 5,
    },
    paginationDotActive: {
        backgroundColor: '#000',
    },
    button: {
        position: 'absolute',
        bottom: 50,
        backgroundColor: '#007AFF',
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 25,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});
export default GetStartedSlider;