import { useNavigation } from "@react-navigation/native";
import React,{useState , useEffect} from "react";
import {View ,Text,StyleSheet,TouchableOpacity ,Platform,Dimensions,Image} from "react-native"
import { M } from "../../components/Styles/style";
import { AndroidFont, iOSFont } from "../../assets/fonts/Fonts";
import { getTimeLeft } from "../../components/getTimeLeft";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const fontScale = Dimensions.get('window').fontScale;



type HeaderProps = {
  title: string;
  image: string;
  endDate: string | Date;
  startDate?: string | Date;
  color?: string;
};

const Header: React.FC<HeaderProps> = ({title, image, endDate, startDate, color}) => {
      const navigation = useNavigation();
      const query = " SELECT * FROM products WHERE active = 1 LIMIT 4 OFFSET 1300"
      const [timeLeft,setTimeLeft] = useState(getTimeLeft(endDate))
      
      
   //setInterval(()=>{setTimeLeft(getTimeLeft(endDate))},1000)
      
      
      return(
        <View style = {{
    
          backgroundColor:color,
          width:Platform.OS === 'ios'?windowWidth * 1.0:windowWidth * 1.1,
          height:Platform.OS === 'ios'?windowWidth * 0.16:windowWidth * 0.16,
          marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
          flexDirection:'row',
          alignItems:'center',
          justifyContent:'space-around'
      
        }}>
        
           <View style = {styles.container1}>
               <View style={styles.icon}>
               <Image
                 style={{width:M(0.10),height:M(0.10),borderRadius:20}}
                 source={{ uri:image}}
                />
              </View>
              <View style = {styles.container2}>
                  <Text style={styles.flashdealText}>{title}</Text>
                  <Text style = {styles.time}>End Date:{timeLeft}</Text>
              </View>
           </View>
           <View>
           <TouchableOpacity 
                // onPress={() => navigation.navigate("Seemore",{query:query})}
                 ><Text style={styles.seemoreText}>See more</Text>
            </TouchableOpacity>
           </View>
        </View>

    )   
   }

   const styles =StyleSheet.create({
    container:
    {
    
      backgroundColor:'#ADE5E3',
      width:Platform.OS === 'ios'?windowWidth * 1.0:windowWidth * 1.1,
      height:Platform.OS === 'ios'?windowWidth * 0.16:windowWidth * 0.16,
      marginBottom:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
      flexDirection:'row',
      alignItems:'center',
      justifyContent:'space-around'
  
    },
    container1:{
       marginTop:Platform.OS === 'ios'?windowWidth * 0.035:windowWidth * 0.035,
       marginBottom:Platform.OS === 'ios'?windowWidth * 0.035:windowWidth * 0.035,
       flexDirection:'row'
    },
    container2:{
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.03:windowWidth * 0.04,
    },
    flashdealText:{
      fontWeight:'400',
      fontSize:Platform.OS === 'ios'?windowWidth * 0.040:windowWidth * 0.040,
      fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
    },
    icon:
    {
    },
    seemoreText:{
      fontWeight:'400',
      fontSize:Platform.OS === 'ios'?windowWidth * 0.04:windowWidth * 0.04,
      color:'black',
    },
    time:{
      fontWeight:'200',
      fontSize:Platform.OS === 'ios'?windowWidth * 0.030:windowWidth * 0.030,
      marginRight:Platform.OS === 'ios'?windowHeight * 0.01:windowHeight * 0.01,
      fontFamily:Platform.OS === 'ios'?iOSFont:AndroidFont,
    }
  }); 

   export default Header;

 