import { render, screen } from '@testing-library/react';
import App from './App';

test('renders library title', () => {
  render(<App />);
  expect(screen.getByText(/guitar library/i)).toBeInTheDocument();
});
