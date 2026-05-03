import React from "react";
import { View, Text } from "react-native";
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import AudioCall from "./AudioCall";
import Friends from "./Friends";

const Tab = createMaterialTopTabNavigator();

const AudioCallsTab = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Practice" component={AudioCall} />
            <Tab.Screen name="Friends" component={Friends} />
        </Tab.Navigator>
    )

}
export default AudioCallsTab;