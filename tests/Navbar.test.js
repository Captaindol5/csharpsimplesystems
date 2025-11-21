import { render, screen } from '@testing-library/react';
import Navbar from '../src/components/Navbar';
import { AppProvider } from '../src/context/AppContext';

const renderWithProvider = (ui) => render(<AppProvider>{ui}</AppProvider>);

test('renders Navbar component with default links', () => {
  renderWithProvider(<Navbar />);
  const linkElement = screen.getByDisplayValue(/Link 1/i);
  expect(linkElement).toBeInTheDocument();
});
