
import { File, Directory, Paths } from 'expo-file-system';
import * as FileSystemLegacy from 'expo-file-system/legacy';
import { Alert, Platform, Linking } from 'react-native';
import * as Sharing from 'expo-sharing';
import * as IntentLauncher from 'expo-intent-launcher';

/**
 * Download a file using the NEW Expo FileSystem API (SDK 54+)
 * 
 * @param url The URL of the file to download
 * @param onProgress Progress callback (0 to 1)
 * @returns The File instance with both file:// and content:// URIs
 */
export const downloadFile = async (
  url: string,
  onProgress: (progress: number) => void
): Promise<{ fileUri: string; contentUri: string | null } | null> => {
  try {
    // Create destination directory
    const destination = new Directory(Paths.cache, 'downloads');
    
    // Ensure directory exists
    if (!destination.exists) {
      destination.create();
    }

    // Download the file
    const downloadedFile = await File.downloadFileAsync(url, destination, {
      idempotent: true,
    });

    console.log('File downloaded to:', downloadedFile.uri);

    // Get content URI for Android (required for sharing/opening)
    let contentUri = null;
    if (Platform.OS === 'android') {
      try {
        contentUri = await FileSystemLegacy.getContentUriAsync(downloadedFile.uri);
        console.log('Content URI:', contentUri);
      } catch (error) {
        console.error('Failed to get content URI:', error);
      }
    }

    return {
      fileUri: downloadedFile.uri,
      contentUri,
    };

  } catch (error) {
    console.error('Download failed:', error);
    Alert.alert('Error', 'Failed to download the file.');
    return null;
  }
};

/**
 * Download with progress tracking using expo/fetch
 */
export const downloadFileWithProgress = async (
  url: string,
  fileName: string,
  onProgress: (progress: number) => void
): Promise<{ fileUri: string; contentUri: string | null } | null> => {
  try {
    const { fetch } = require('expo/fetch');

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const contentLength = response.headers.get('content-length');
    const total = contentLength ? parseInt(contentLength, 10) : 0;

    const file = new File(Paths.cache, 'downloads', fileName);
    
    // Ensure parent directory exists
    const parentDir = new Directory(Paths.cache, 'downloads');
    if (!parentDir.exists) {
      parentDir.create();
    }

    // Create file if doesn't exist
    if (!file.exists) {
      file.create();
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('No response body');
    }

    const chunks: Uint8Array[] = [];
    let receivedLength = 0;

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      chunks.push(value);
      receivedLength += value.length;

      if (total > 0) {
        const progress = receivedLength / total;
        onProgress(progress);
      }
    }

    const allChunks = new Uint8Array(receivedLength);
    let position = 0;
    for (const chunk of chunks) {
      allChunks.set(chunk, position);
      position += chunk.length;
    }

    file.write(allChunks);

    console.log('Download complete:', file.uri);

    // Get content URI for Android
    let contentUri = null;
    if (Platform.OS === 'android') {
      try {
        contentUri = await FileSystemLegacy.getContentUriAsync(file.uri);
        console.log('Content URI:', contentUri);
      } catch (error) {
        console.error('Failed to get content URI:', error);
      }
    }

    return {
      fileUri: file.uri,
      contentUri,
    };

  } catch (error) {
    console.error('Download failed:', error);
    Alert.alert('Error', 'Failed to download the file.');
    return null;
  }
};

/**
 * Open a downloaded file using the appropriate app
 * Handles Android content URI conversion
 */
export const openFile = async (fileUri: string, mimeType?: string) => {
  try {
    if (Platform.OS === 'android') {
      // Convert to content URI
      const contentUri = await FileSystemLegacy.getContentUriAsync(fileUri);
      
      // Open with Intent Launcher
      await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
        data: contentUri,
        flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
        type: mimeType || '*/*',
      });
    } else {
      // iOS - can use file:// URI directly
      await Sharing.shareAsync(fileUri);
    }
  } catch (error) {
    console.error('Failed to open file:', error);
    Alert.alert('Error', 'Failed to open the file.');
  }
};

/**
 * Share a downloaded file
 */
export const shareFile = async (fileUri: string) => {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Error', 'Sharing is not available on this device');
      return;
    }

    if (Platform.OS === 'android') {
      // Convert to content URI first
      const contentUri = await FileSystemLegacy.getContentUriAsync(fileUri);
      await Sharing.shareAsync(contentUri);
    } else {
      await Sharing.shareAsync(fileUri);
    }
  } catch (error) {
    console.error('Failed to share file:', error);
    Alert.alert('Error', 'Failed to share the file.');
  }
};

/**
 * Download and open a file
 * Complete workflow example
 */
export const downloadAndOpenFile = async (
  url: string,
  onProgress: (progress: number) => void
) => {
  try {
    // Download the file
    const result = await downloadFile(url, onProgress);
    
    if (!result) {
      return;
    }

    // Determine mime type from URL
    const extension = url.split('.').pop()?.toLowerCase();
    const mimeTypes: Record<string, string> = {
      pdf: 'application/pdf',
      mp4: 'video/mp4',
      mp3: 'audio/mpeg',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      png: 'image/png',
      txt: 'text/plain',
      doc: 'application/msword',
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    };
    const mimeType = extension ? mimeTypes[extension] : undefined;

    // Open the file
    if (Platform.OS === 'android' && result.contentUri) {
      await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
        data: result.contentUri,
        flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
        type: mimeType || '*/*',
      });
    } else {
      await openFile(result.fileUri, mimeType);
    }

    Alert.alert('Success', 'File downloaded and opened successfully!');
  } catch (error) {
    console.error('Failed to download and open file:', error);
    Alert.alert('Error', 'Failed to download and open the file.');
  }
};

/**
 * LEGACY API version with content URI support
 */
export const downloadFileLegacy = async (
  url: string,
  onProgress: (progress: number) => void
): Promise<{ fileUri: string; contentUri: string | null } | null> => {
  try {
    const fileUri = (FileSystemLegacy.documentDirectory || FileSystemLegacy.cacheDirectory || '') + 
                    url.split('/').pop();

    const downloadResumable = FileSystemLegacy.createDownloadResumable(
      url,
      fileUri,
      {},
      (downloadProgress: any) => {
        const progressPercent =
          downloadProgress.totalBytesWritten /
          downloadProgress.totalBytesExpectedToWrite;
        onProgress(progressPercent);
      }
    );

    const result = await downloadResumable.downloadAsync();

    if (!result) {
      Alert.alert('Download Cancelled', 'The download was cancelled.');
      return null;
    }

    // Get content URI for Android
    let contentUri = null;
    if (Platform.OS === 'android') {
      try {
        contentUri = await FileSystemLegacy.getContentUriAsync(result.uri);
      } catch (error) {
        console.error('Failed to get content URI:', error);
      }
    }

    return {
      fileUri: result.uri,
      contentUri,
    };

  } catch (error) {
    console.error('Download failed:', error);
    Alert.alert('Error', 'Failed to download the file.');
    return null;
  }
};

/**
 * Example Usage:
 * 
 * // Download and get both file:// and content:// URIs
 * const result = await downloadFile(
 *   'https://example.com/video.mp4',
 *   (progress) => console.log(`${(progress * 100).toFixed(2)}%`)
 * );
 * 
 * if (result) {
 *   console.log('File URI:', result.fileUri); // Use for internal app access
 *   console.log('Content URI:', result.contentUri); // Use for sharing/opening
 * }
 * 
 * // Download and open immediately
 * await downloadAndOpenFile(
 *   'https://example.com/document.pdf',
 *   (progress) => console.log(`${(progress * 100).toFixed(2)}%`)
 * );
 * 
 * // Share a file
 * await shareFile(result.fileUri);
 * 
 * // Open a file with specific mime type
 * await openFile(result.fileUri, 'video/mp4');
 */

// Make sure you have these packages installed:
// npm install expo-sharing expo-intent-launcher








 export const locateFile = async (url:string) => {
    if (url) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Error", "No file found to open.");
    }
  };
