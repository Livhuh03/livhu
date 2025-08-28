import React,{useState} from "react";
import{StyleSheet,Text,View} from "react-native";

export default function App()
{
  const[people,setPeople]=useState([
    { name: 'shaun', key: '1' },
    { name: 'yoshi', key: '2' },
    { name: 'mario', key: '3' },
    { name: 'luigi', key: '4' },
    { name: 'peach', key: '5' },
    { name: 'toad', key: '6' },
    { name: 'livhu', key: '7' },
    { name: 'mashudu', key: '8' },  
    { name: 'lufuno', key: '9' },
    { name: 'thendo', key: '10' },
    
  ]);
  return(
    <View style={styles.container}>
      
      {people.map(item => (
          <view key= {item.key}>
        
          <Text>= {item.name}</Text>
        
          </view>
        )
      )}
    </View>
  );
}
const styles=StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#fff",
    alignItems:"center",
    justifyContent:"center",
    paddingTop:40,
    paddingHorizontal:20,
  }
});