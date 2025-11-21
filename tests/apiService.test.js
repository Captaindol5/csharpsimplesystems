import { vi } from 'vitest';
import axios from 'axios';
import { fetchData, saveData } from '../src/services/apiService';

vi.mock('axios');

beforeEach(() => {
  vi.clearAllMocks();
});

test('fetches data from the API', async () => {
  const mockResponse = { components: [] };
  axios.get.mockResolvedValue({ data: mockResponse });

  const data = await fetchData();
  expect(data).toEqual(mockResponse);
  expect(axios.get).toHaveBeenCalledWith('/api/components');
});

test('saves data to the API', async () => {
  const payload = { title: 'Test' };
  const mockResponse = { success: true };
  axios.post.mockResolvedValue({ data: mockResponse });

  const response = await saveData(payload);
  expect(response).toEqual(mockResponse);
  expect(axios.post).toHaveBeenCalledWith('/api/components', payload);
});
