import * as React from 'react';
//navigation libraries
import {createStaticNavigation} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

//end navigation libraries
//import component
import Home from './component/Home';
import Courses from './component/Courses';
import BareMenu from './component/BareMenu'
//end import component
import { StatusBar, useColorScheme} from 'react-native';
import {SafeAreaProvider } from 'react-native-safe-area-context';
//import Icons
import Icon from 'react-native-vector-icons/FontAwesome';



const MyTab = createBottomTabNavigator({
  screenOptions: ({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => {
      let iconName;
      const focusedColor='#8184eb';
     switch(route.name) {
      case "Home":
        iconName='home';
        color=focused ? focusedColor: color;
        break;
        case "Courses":
        iconName='book';
        color=focused ? focusedColor : color;
        break;
        case "BareMenu":
        iconName='list';
        color=focused ? focusedColor : color;
        break
     }
      // You can return any component that you like here!
      return <Icon name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: '#8184eb',
    tabBarInactiveTintColor: '#938f8f',
  }),
  screens:{
    Home: {
      screen: Home,
      Details: 'DetailsScreen',
      options: {
        headerShown: false,
       },
    },
    Courses:{
      screen: Courses,
      options: {
        headerShown: false,
       },
    },
    BareMenu:{
      screen: BareMenu,
      options: {
        headerShown: false,
       },
    }
  }
})
const Navigation = createStaticNavigation(MyTab);
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <SafeAreaProvider style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Navigation />
    </SafeAreaProvider>

  );
}
const styles = {
  container : {
    flex: 1,
    paddingTop: 30,
    paddingBottom: 30,
  },
  listMenu: {
  width: "25%",
  backgroundColor: "#ffffff",
  alignItems: "center",
  borderRightWidth: 1,
  borderRightColor: "#e6e6e6",
  }
  ,
  row:{
    flex:1,
    flexDirection:"row",
    flexWrap:"wrap",
  },
  textButton:{
    backgroundColor:"black",
    width:"100%",
    height:'100%',
    padding:8,
    textAlign:"center"}
}

export default App;
