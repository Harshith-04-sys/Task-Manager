import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Import the Tailwind/Glassmorphism styles

//this is classic way to mount react into html , starting point of react app
//strict mode is only for dev mode it helps to find potential problems in app

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
