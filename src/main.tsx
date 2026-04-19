import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { PayPalScriptProvider } from "@paypal/react-paypal-js";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PayPalScriptProvider options={{ "clientId": "test" }}>
      <App />
    </PayPalScriptProvider>
  </StrictMode>,
);
