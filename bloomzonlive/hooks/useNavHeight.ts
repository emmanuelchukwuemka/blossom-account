import { useSafeAreaInsets } from "react-native-safe-area-context";

const useNavHeight = () => {
const top=useSafeAreaInsets();
return top.top
}


export default useNavHeight;
