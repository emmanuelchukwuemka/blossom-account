import * as FileSystem from "expo-file-system";
import { Alert, Linking } from "react-native";

/**
   * Asynchronously download a file from the given URL.
   * @param url The URL of the file to download.
   */
 export  const downloadFile = async (url: string,onProgress:(prop:number)=>void) => {
    try {
      // Set file URI to save the downloaded file
      const fileUri = (FileSystem?.documentDirectory ||"")+ url.split("/").pop();

      // Start download with progress callback
      const downloadResumable = FileSystem.createDownloadResumable(
        url,
        fileUri,
        {},
        (progress) => {
          const progressPercent = progress.totalBytesWritten / progress.totalBytesExpectedToWrite;
          onProgress(progressPercent);
        }
      );

      // Download the file
      const result = await downloadResumable.downloadAsync();
      // Alert.alert("Download Complete", "File downloaded successfully!",undefined,{
      //   onDismiss:()=>{
      //     console.log(result?.uri)
      //   }
      // })

    return result?.uri || null;

      // Alert user

    } catch (error) {
      console.error("Download failed:", error);
      Alert.alert("Error", "Failed to download the file.");
    }
  };

  /**
   * Open the downloaded file using the device's default file viewer.
   */
 export const locateFile = async (url:string) => {
    if (url) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Error", "No file found to open.");
    }
  };
