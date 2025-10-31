import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

// Centralize API base URL so components can use relative paths (e.g. /api/orders)
// This will prefer an environment variable when present (useful for local overrides)
const API_URL = process.env.REACT_APP_API_URL || 'https://restro-backend-uxsb.onrender.com';
axios.defaults.baseURL = API_URL;
