import axios from 'axios';

export const fetchData = async () => {
  try {
    const response = await axios.get('/api/components');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch data', error);
    throw error;
  }
};

export const saveData = async (data) => {
  try {
    const response = await axios.post('/api/components', data);
    return response.data;
  } catch (error) {
    console.error('Failed to save data', error);
    throw error;
  }
};
