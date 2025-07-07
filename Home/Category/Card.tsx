import { useNavigation } from "@react-navigation/native";
import {View ,Text,StyleSheet,Image,TouchableOpacity ,Platform,Dimensions} from "react-native"
import { iOSFont,AndroidFont } from "../../assets/fonts/Fonts";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;


type CardProps = {
  id: string | number;
  title: string;
  image: any; // You can replace 'any' with the correct type for your image source if known
};

const Card = ({ id, title, image }: CardProps) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      //onPress={() => navigation.navigate("KeepShoping", { id: id, placeholder: title })}
      style={{ borderRadius: 2 }}
    >
      <View style={styles.card}>
        <Text numberOfLines={2} style={styles.title}>{title} </Text>
        <View style={styles.imageContainer}>
          <Image
            style={styles.image}
            source={image}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

   const styles =StyleSheet.create({
    card:
    {
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
      marginRight:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
      backgroundColor:'white',
      borderWidth:1,
      borderColor:'rgba(25 , 25 , 255 , 0.1)',
      width:Platform.OS === 'ios'?windowWidth * 0.35:windowWidth * 0.36,
      height: Platform.OS === 'ios'?windowWidth * 0.45:windowWidth * 0.45,
      marginBottom:Platform.OS === 'ios'?windowWidth * 0.01:windowWidth * 0.01,
      borderRadius:10,
    },
    image:{
       width:Platform.OS === 'ios'?windowWidth * 0.25:windowWidth * 0.26,
       height: Platform.OS === 'ios'?windowWidth * 0.25:windowWidth * 0.26, 
       marginTop:Platform.OS === 'ios'?(-windowWidth * 0.1):(-windowWidth * 0.04), 
    },
    title:{
      marginLeft:Platform.OS === 'ios'?windowWidth * 0.02:windowWidth * 0.03,
      width:Platform.OS === 'ios'?windowWidth * 0.26:windowWidth * 0.27,
      marginTop:Platform.OS === 'ios'?windowHeight * 0.015:windowHeight * 0.015,
      height: Platform.OS === 'ios'?windowWidth * 0.2:windowWidth * 0.16,
      fontSize: Platform.OS === 'ios'?windowWidth * 0.035:windowWidth * 0.033,
      fontFamily:Platform.OS === 'ios'?iOSFont :AndroidFont,
    },
    imageContainer:{
      backgroundColor:"white",
      height: Platform.OS === 'ios'?windowWidth * 0.2:windowWidth * 0.16,
      borderBottomLeftRadius:10,
      borderBottomRightRadius:10,
      display:"flex",
      justifyContent:"center",
      alignItems:"center"
    }
  });

   export default Card;