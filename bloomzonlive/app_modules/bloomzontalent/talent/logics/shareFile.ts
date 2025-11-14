import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
import { Alert, Platform } from 'react-native';

export const shareFile = async (fileUrl: string) => {
  try {
    // Check if sharing is available on the platform
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Sharing not available', 'Sharing is not available on this device.');
      return;
    }

    // Ensure the file is downloaded locally
    const localFileUri = fileUrl.startsWith('file://')
      ? fileUrl
      : `${FileSystem.cacheDirectory}${fileUrl.split('/').pop()}`;

    // If the file needs to be downloaded
    if (!fileUrl.startsWith('file://')) {
      await FileSystem.downloadAsync(fileUrl, localFileUri);
    }

    // Share the file
    await Sharing.shareAsync(localFileUri);
  } catch (error) {
    console.error('Error sharing file:', error);
    Alert.alert('Error', 'An error occurred while trying to share the file.');
  }
};
