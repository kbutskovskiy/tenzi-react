import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Tenzi from './components/Tenzi';
import './style.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main>
      <Tenzi />
    </main>
  </StrictMode>,
);
