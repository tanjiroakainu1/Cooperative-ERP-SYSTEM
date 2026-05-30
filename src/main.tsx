import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { DataProvider } from '@/context/DataContext';
import { StorageSync } from '@/components/StorageSync';
import { AiChatbot } from '@/components/AiChatbot';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <DataProvider>
        <StorageSync />
        <App />
        <AiChatbot />
      </DataProvider>
    </BrowserRouter>
  </StrictMode>
);
