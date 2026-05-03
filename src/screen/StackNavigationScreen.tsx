import { createStackNavigator } from '@react-navigation/stack';
import Splash from './Splash';
import GetStartedSlider from './getstarted/GetStartedSlider';
import Login from './auth/Login';
import { NavigationContainer } from '@react-navigation/native';
import Home from './Home';
import BottomTab from './BottomTab';
import EditProfileScreen from './EditProfile';
import AudioCallsTab from './callscreen/AudiocallsTab';
import Calling from './callscreen/Calling';

const Stack = createStackNavigator();

const StackNavigationScreen = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Splash"
                    component={Splash}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Slide"
                    component={GetStartedSlider}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="Login"
                    component={Login} />
                <Stack.Screen
                    name="home"
                    component={BottomTab}
                    options={{ headerShown: false }} />
                <Stack.Screen
                    name="EditProfile"
                    component={EditProfileScreen} />
                <Stack.Screen
                    name="AudioCalls"
                    component={AudioCallsTab} />
                <Stack.Screen
                    name="Calls"
                    component={Calling} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default StackNavigationScreen;