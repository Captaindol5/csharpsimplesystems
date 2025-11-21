import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import FileUpload from '../src/components/FileUpload';

const uploadImageMock = vi.fn();

vi.mock('../src/hooks/useImageUpload', () => ({
  default: () => ({
    uploadImage: uploadImageMock,
    loading: true,
    imageUrl: 'http://example.com/image.jpg',
    error: null
  })
}));

test('uploads image correctly', () => {
  render(<FileUpload />);
  const fileInput = screen.getByLabelText(/Upload Image/i);
  fireEvent.change(fileInput, {
    target: { files: [new File(['dummy content'], 'test.jpg', { type: 'image/jpeg' })] }
  });

  expect(uploadImageMock).toHaveBeenCalled();
  expect(screen.getByText(/Uploading/i)).toBeInTheDocument();
  expect(screen.getByAltText(/Uploaded/i)).toBeInTheDocument();
});
