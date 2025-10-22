import { useNavigation, useRouter } from "expo-router";

const router = useRouter();
const navigation = useNavigation();

const handleGoBack = () => {
  if (navigation.canGoBack()) {
    navigation.goBack();
  } else {
    router.push("/home"); // fallback route or default page
  }
};
export default handleGoBack;