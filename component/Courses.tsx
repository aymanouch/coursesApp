import React, { useState } from 'react';
import{ View, Text } from "react-native";
import Icon from 'react-native-vector-icons/FontAwesome';


const Courses = () => {
  const [isShowList, setShowList] = useState(false);
  return (
    <View style={styles.viewContainer}>
      <Text style={styles.bigTitle}>courses :</Text>
      <View style={styles.flexContainer}>
        <Text  style={styles.smallTitle} onPress={() =>  isShowList === false ? setShowList(true) : setShowList(false)}>math</Text>
        <Text style={{textAlign:'center', lineHeight:50}}>
          <Icon name={isShowList ===false ? "arrow-down" : "arrow-up"}
          style={{fontWeight:'normal'}}size={20} color="#000000"
          />
        </Text>
      </View>
    </View>
  )
}
const colorPrimary = '#3566ee';
const styles={
  viewContainer:{
    padding: 16,
  },
  bigTitle:{
    color: "#000000",
    fontSize: 50,
    padding: 8,
    fontWeight: 'bold',
  },
  smallTitle:{
    fontSize: 30,
    color: colorPrimary,
    padding: 8,
    borderBottomWidth: 2,
    borderBottomColor: colorPrimary,

  },
  flexContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
}
export default Courses