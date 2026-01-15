import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import footer from './footer';

describe('<footer />', () => {
  test('it should mount', () => {
    render(<footer />);

    const footer = screen.getByTestId('footer');

    expect(footer).toBeInTheDocument();
  });
});