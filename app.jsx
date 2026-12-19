import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
    return (
        <div>
            <h1>Donation Station</h1>
            <p>React is ready!</p>
        </div>
    );
}

const rootElement = document.getElementById('react-root');

if (rootElement) {
    createRoot(rootElement).render(<App />);
}
