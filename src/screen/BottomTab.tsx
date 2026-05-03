import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './Home';
import Course from './tabscreen/Course';
import Progress from './tabscreen/Progress';
import UserProfile from './tabscreen/UserProfile';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: 'white',
                    borderTopColor: 'transparent',
                    elevation: 10,
                    borderRadius: 30,
                    height: 60,
                    position: 'absolute',
                    left: 20,
                    right: 20,
                    bottom: 10,
                    marginHorizontal: 20,
                },

                tabBarLabelStyle: {
                    fontSize: 16,
                },
                tabBarActiveTintColor: '#007bff',
                tabBarInactiveTintColor: '#333',

            }}>
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="Course" component={Course} />
            <Tab.Screen name="Pro" component={Course} />
            <Tab.Screen name="Progress" component={Progress} />
            <Tab.Screen name="Profile" component={UserProfile} />
        </Tab.Navigator>
    );
}
export default BottomTab;