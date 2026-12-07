import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Tenzi from './components/Tenzi';
import './style.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing root element');

createRoot(root).render(
  <StrictMode>
    <main>
      <Tenzi />
    </main>
  </StrictMode>,
);
