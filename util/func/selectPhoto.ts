import * as ImagePicker from "expo-image-picker";

const handleSelectPhoto = async (
  callback: (src: string) => void,
  aspect?: [number, number]
) => {
  try {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,          // ✅ enables cropping
      aspect: aspect ?? [1, 1],     // ✅ default square crop
      quality: 0.9,
    });

    if (!result.canceled && result.assets.length > 0) {
      const file = result.assets[0].uri;
      callback(file);
    }
  } catch (err) {
    console.error("Image pick error:", err);
  }
};
export default handleSelectPhoto