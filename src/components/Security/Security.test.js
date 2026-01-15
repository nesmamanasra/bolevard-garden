import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Security from './Security';

describe('<Security />', () => {
  test('it should mount', () => {
    render(<Security />);

    const security = screen.getByTestId('Security');

    expect(security).toBeInTheDocument();
  });
});