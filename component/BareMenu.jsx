import React from 'react';
import { FlatList, View, Text } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';


function BareMenu() {
  const navigation = useNavigation();
  const dataList = [
    {key: 'info', iconName:'info'},
    {key: 'Home', iconName:'home'},
    {key: 'Courses',iconName:'book'},
    {key: 'calendar',iconName:'calendar'}];
  return(
      <View style={styles.listMenu}>
        <FlatList numColumns={4} data={dataList} renderItem={({item}) => (
            <View style={styles.listMenu}>
              <Text style={styles.textButton}  onPress={() => console.log('pressed')}>
                <Icon name={item.iconName} size={30} color="#900" />
                </Text>
            </View>)}/>
      </View>
  );
}
const styles = {
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor:"red"
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
        color:"black"
    }
    }
export default BareMenu