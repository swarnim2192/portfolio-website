import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the contact section', () => {
  render(<App />);
  expect(screen.getByText(/let's work together/i)).toBeInTheDocument();
});
