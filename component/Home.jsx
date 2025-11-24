import React from "react";
import{ View, Text, Button} from "react-native";
import {useNavigation} from '@react-navigation/native';
import BareMenu from "./BareMenu";

const Home = () => {
     const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Text style={styles.text}>welcome student to our app let started</Text>
            <Text> this app is created by plus and hub team</Text>
        </View>
    );
}
const styles = {
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:"",
        marginRight: 16,
        marginLeft:16,
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
        color:"black",
        textTransform:'capitalize',
    }
    }
export default Home;