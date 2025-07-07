
import {Platform,Dimensions} from 'react-native'

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const M = (V) =>{

    return Platform.OS === 'ios'?windowWidth * V:windowWidth * V

}

export const H = (ios,android) =>{
 return Platform.OS === 'ios'?windowHeight *  ios:windowHeight * android;
}


export const W = (ios,android) =>{
    return Platform.OS === 'ios'?windowWidth *  ios:windowWidth * ios;
}
