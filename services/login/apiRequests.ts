// apiRequests.js in the order   //ENDPOINT, !BODY, TOKEN, LOADING, TOAST codenamed EN-BO-TO-LO-TO /lol/
import Toast from 'react-native-toast-message';
import { logger, LogCategories } from '../../utils/logger';

export const BASE_URL = 'https://bloomzon-server.vercel.app/api/v1/';

// Helper function to show success messages
const showToastSuccess = (message: string) => {
  Toast.show({
    type: 'success',
    text1: 'Success',
    text2: message,
  });
};

// Helper function to show error messages
const showToastError = (message: string) => {
  Toast.show({
    type: 'error',
    text1: 'Error',
    text2: message,
  });
};

// POST request
export const postData = async (
  endpoint: string,
  body: any,
  userToken: string | number | null,
  setLoading?: (isLoading: boolean) => void,
  showSuccess: boolean = true
) => {
  logger.info(LogCategories.API, `POST request to: ${endpoint}`, { body });
  if (setLoading) setLoading(true);
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error('Failed to create data.');
    }
    const data = await response.json();
    logger.info(LogCategories.API, `POST success: ${endpoint}`, data);
    if (showSuccess) showToastSuccess(data.message || 'Data created successfully');
    return data;
  } catch (error: any) {
    logger.error(LogCategories.API, `POST error: ${endpoint}`, error);
    showToastError(error.message || 'An error occurred while creating data.');
    console.error('POST request error:', error);
  } finally {
    if (setLoading) setLoading(false);
  }
};

// GET request
export const getData = async (
  endpoint: string,
  userToken: string | number | null,
  setLoading?: (isLoading: boolean) => void,
  showSuccess: boolean = true
) => {
  logger.info(LogCategories.API, `GET request to: ${endpoint}`);
  if (setLoading) setLoading(true);
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${userToken}`,
      },
    });
    if (!response.ok) {
      throw new Error('Failed to fetch data.');
    }
    const data = await response.json();
    logger.info(LogCategories.API, `GET success: ${endpoint}`, data);
    if (showSuccess) showToastSuccess(data.message || 'Data fetched successfully');
    return data;
  } catch (error: any) {
    logger.error(LogCategories.API, `GET error: ${endpoint}`, error);
    showToastError(error.message || 'An error occurred while fetching data.');
    console.error('GET request error:', error);
  } finally {
    if (setLoading) setLoading(false);
  }
};

// PATCH request
export const patchData = async (
  endpoint: string,
  body: any,
  userToken: string | number | null,
  setLoading?: (isLoading: boolean) => void,
  showSuccess: boolean = true
) => {
  logger.info(LogCategories.API, `PATCH request to: ${endpoint}`, { body });
  if (setLoading) setLoading(true);
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error('Failed to update data.');
    }
    const data = await response.json();
    logger.info(LogCategories.API, `PATCH success: ${endpoint}`, data);
    if (showSuccess) showToastSuccess(data.message || 'Data updated successfully');
    return data;
  } catch (error: any) {
    logger.error(LogCategories.API, `PATCH error: ${endpoint}`, error);
    showToastError(error.message || 'An error occurred while updating data.');
    console.error('PATCH request error:', error);
  } finally {
    if (setLoading) setLoading(false);
  }
};

// PUT request
export const putData = async (
  endpoint: string,
  body: any,
  userToken: string | number | null,
  setLoading?: (isLoading: boolean) => void,
  showSuccess: boolean = true
) => {
  logger.info(LogCategories.API, `PUT request to: ${endpoint}`, { body });
  if (setLoading) setLoading(true);
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`,
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error('Failed to replace data.');
    }
    const data = await response.json();
    logger.info(LogCategories.API, `PUT success: ${endpoint}`, data);
    if (showSuccess) showToastSuccess(data.message || 'Data replaced successfully');
    return data;
  } catch (error: any) {
    logger.error(LogCategories.API, `PUT error: ${endpoint}`, error);
    showToastError(error.message || 'An error occurred while replacing data.');
    console.error('PUT request error:', error);
  } finally {
    if (setLoading) setLoading(false);
  }
};

// DELETE request
export const deleteData = async (
  endpoint: string,
  userToken: string | number | null,
  setLoading?: (isLoading: boolean) => void,
  showSuccess: boolean = true
) => {
  logger.info(LogCategories.API, `DELETE request to: ${endpoint}`);
  if (setLoading) setLoading(true);
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${userToken}`,
      },
    });
    if (!response.ok) {
      throw new Error('Failed to delete data.');
    }
    logger.info(LogCategories.API, `DELETE success: ${endpoint}`);
    if (showSuccess) showToastSuccess('Data deleted successfully');
    return 'Data deleted successfully';
  } catch (error: any) {
    logger.error(LogCategories.API, `DELETE error: ${endpoint}`, error);
    showToastError(error.message || 'An error occurred while deleting data.');
    console.error('DELETE request error:', error);
  } finally {
    if (setLoading) setLoading(false);
  }
};
