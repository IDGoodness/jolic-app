import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/oswald/500.css';
import '@fontsource/oswald/700.css';
import App from './App.jsx';
import './index.css';
import { AudioPlayerProvider } from './audio-player-context.jsx';

if ('serviceWorker' in navigator) {
  let hasController = Boolean(navigator.serviceWorker.controller);
  let isReloading = false;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hasController) {
      hasController = true;
      return;
    }
    if (isReloading) return;

    isReloading = true;
    window.location.reload();
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AudioPlayerProvider>
      <App />
    </AudioPlayerProvider>
  </React.StrictMode>
);
