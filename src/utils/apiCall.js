import axios from 'axios';

export const apiCall = async (endpoint, method = 'GET', data = null) => {
  try {
    const response = await axios({
      method,
      url: `/api/${endpoint}`,
      data
    });
    return response.data;
  } catch (error) {
    console.error('API call failed', error);
    throw error;
  }
};
