import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global tokens and shared styles load first, so each section's stylesheet can override them.
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
