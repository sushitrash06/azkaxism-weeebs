import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

console.log(
  "%c WIBUDEV %c Peak Frontend Engineering %c",
  "background:#00f2ff;color:#0f0f1b;padding:4px 8px;border-radius:4px;font-weight:bold;",
  "background:#ff007a;color:#ffffff;padding:4px 8px;border-radius:4px;font-weight:bold;",
  "color:inherit;"
);
console.log("Welcome to my portfolio! If you're reading this, you're either a dev or a very curious waifu/husbando. Either way, let's build something cracked! 🚀");

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
