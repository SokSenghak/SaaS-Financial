import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import App from './App.tsx';
import './index.css';

// Polyfill findDOMNode for React 19 compatibility with older library versions (like Recharts)
// @ts-ignore
if (typeof window !== 'undefined' && !ReactDOM.findDOMNode) {
  // @ts-ignore
  ReactDOM.findDOMNode = function (componentOrElement: any) {
    if (!componentOrElement) return null;
    if (componentOrElement instanceof HTMLElement) return componentOrElement;
    if (componentOrElement.current) return componentOrElement.current;
    return null;
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
