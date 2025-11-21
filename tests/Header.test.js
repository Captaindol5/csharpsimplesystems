import { render, screen } from '@testing-library/react';
import Header from '../src/components/Header';
import { AppProvider } from '../src/context/AppContext';

const renderWithProvider = (ui) => render(<AppProvider>{ui}</AppProvider>);

test('renders Header component', () => {
  renderWithProvider(<Header />);
  const headerElement = screen.getByPlaceholderText(/Enter title/i);
  expect(headerElement).toBeInTheDocument();
});
