import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
    it('renders without crashing', () => {
        render(<App />);
        // Assuming you have some text like "Hello Vite" in your App
        expect(screen.getByText(/hello/i)).toBeDefined();
    });
});