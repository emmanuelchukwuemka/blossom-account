import { useSafeAreaInsets } from "react-native-safe-area-context";


const useNavBottomHeight = () => {
const top=useSafeAreaInsets();
return top.bottom
}


export default useNavBottomHeight
