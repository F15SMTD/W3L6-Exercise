import { StatusBar } from 'expo-status-bar';
import { Text, View , TextInput, Button, Alert, TouchableOpacity, ToastAndroid, ScrollView } from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {useState} from 'react';
import Questions from './components/questions'

const InputBox = ({label,onChangeText}) => {
  return(
    <View>
      <Text>{label}</Text>
      <TextInput style={{borderWidth: 1}} onChangeText={onChangeText} />
    </View>
  )
}

const App = () => {
  const [userQANS1, setAns1] = useState(" ")
  const [userQANS2, setAns2] = useState(" ")
  const [userQANS3, setAns3] = useState(" ")
  return (
    <ScrollView>
      <Questions Qname={"Which F1 Driver is this?"} icon_name={"car"} picture={require("./img/MVerstappen.jpg")} />
      <Picker onValueChange={(value) => setAns1(value)}>
        <Picker.Item label="Max Verstappen" value="33"/>
        <Picker.Item label="Charles Leclerc" value="16"/>
        <Picker.Item label="Oscar Piastri" value="81"/>
      </Picker>
      <Questions Qname={"Which F1 Track is this?"} icon_name={"location-dot"} picture={require("./img/COTA.jpg")}/>
      <Picker onValueChange={(value) => setAns2(value)}>
        <Picker.Item label="Baku" value="Baku"/>
        <Picker.Item label="Circuits of the Americas" value="COTA"/>
        <Picker.Item label="Marina Bay" value="Singapore"/>
      </Picker>
      <Questions Qname={"Which F1 Team is this?"} icon_name={"steam"} picture={require("./img/HAASF1.jpg")}/>
      <Picker onValueChange={(value) => setAns3(value)}>
        <Picker.Item label="Visa CashApp Racing Bulls" value="VCARB"/>
        <Picker.Item label="HAAS" value="HAAS"/>
        <Picker.Item label="Kick Sauber Stake F1 Team" value="KSSF1T"/>
      </Picker>
      <Button title = "Submit" color="#017373ff"
      onPress={()=>{
        let QANS = [userQANS1,userQANS2,userQANS3]
        let correctans = 0
        const ans = ["33","COTA","HAAS"]
        for (let i = 0; i<3; i++){
          if (QANS[i] == ans[i]){
            correctans = correctans + 1
          }
        }
        let mymessage= 'You got  '+correctans+" Correct"
        Alert.alert(mymessage)
      }} >
      </Button>
      <StatusBar translucent={false} />
    </ScrollView>
  );
}


export default App;
