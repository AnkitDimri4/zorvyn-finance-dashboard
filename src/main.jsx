import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { FinanceProvider } from './context/FinanceContext';

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <FinanceProvider>
        <App />
      </FinanceProvider>
    </React.StrictMode>,
  );
}

// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App.tsx';
// import './index.css';
// import { FinanceProvider } from './context/FinanceContext';

// ReactDOM.createRoot(document.getElementById('root')!).render(
//   <React.StrictMode>
//     <FinanceProvider>
//       <App />
//     </FinanceProvider>
//   </React.StrictMode>,
// );