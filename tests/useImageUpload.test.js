import { renderHook, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import useImageUpload from '../src/hooks/useImageUpload';
import cloudinaryService from '../src/services/cloudinaryService';

vi.mock('../src/services/cloudinaryService');

const mockedUrl = 'https://example.com/uploaded.jpg';

beforeEach(() => {
  vi.clearAllMocks();
});

test('uploads image and shows URL', async () => {
  cloudinaryService.mockResolvedValue(mockedUrl);
  const file = new File(['dummy content'], 'test.jpg', { type: 'image/jpeg' });

  const { result } = renderHook(() => useImageUpload());

  await result.current.uploadImage(file);

  expect(cloudinaryService).toHaveBeenCalledWith(file);
  await waitFor(() => expect(result.current.imageUrl).toBe(mockedUrl));
  expect(result.current.loading).toBe(false);
});
